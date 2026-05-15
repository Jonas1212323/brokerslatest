import Transaction from "@/app/models/Transaction.js";
import Wallet from "@/app/models/Wallet.js";
import sequelize from "@/app/lib/sequelize.js";
import { getUser } from "../../../api/lib/auth.js";
import { sendNotification } from "../../lib/notificationHelper.js"; // Relative to your admin route

export async function POST(req) {
  // 1️⃣ Check admin user
  const user = await getUser();
  if (!user || user.role !== "admin") {
    return new Response(null, { status: 303, headers: { Location: "/" } });
  }

  // 2️⃣ Parse request body
  const bodyText = await req.text();
  const params = new URLSearchParams(bodyText);
  const transactionId = params.get("transactionId");

  if (!transactionId) {
    return new Response(null, { status: 303, headers: { Location: "/dashboard/admin" } });
  }

  try {
    let targetUserId = null;
    let approvedAmount = 0;

    // 3️⃣ Wrap in a Sequelize transaction
    await sequelize.transaction(async (t) => {
      // 3a. Find the transaction
      const transactionRecord = await Transaction.findByPk(transactionId, { transaction: t });
      if (!transactionRecord || transactionRecord.status !== "pending") {
        throw new Error("Invalid or non-pending transaction");
      }

      // Store data for the notification after commit
      targetUserId = transactionRecord.userId;
      approvedAmount = transactionRecord.amount;

      // 3b. Find user's wallet
      const wallet = await Wallet.findOne({ where: { userId: targetUserId }, transaction: t });
      if (!wallet) {
        throw new Error("User wallet not found");
      }

      // 3c. Update wallet balance safely
      const currentBalance = parseFloat(wallet.balance);
      const transactionAmount = parseFloat(approvedAmount);

      if (isNaN(currentBalance) || isNaN(transactionAmount)) {
        throw new Error("Invalid balance or transaction amount");
      }

      wallet.balance = (currentBalance + transactionAmount).toFixed(2);
      await wallet.save({ transaction: t });

      // 3d. Mark transaction as successful
      transactionRecord.status = "success";
      await transactionRecord.save({ transaction: t });
    });

    // 4️⃣ TRIGGER NOTIFICATION TO THE USER
    // We do this OUTSIDE the transaction block to avoid locking DB rows 
    // while waiting for the notification creation.
    if (targetUserId) {
      await sendNotification({
        userId: targetUserId,
        title: "Deposit Confirmed ✅",
        message: `Great news! Your deposit of $${parseFloat(approvedAmount).toLocaleString()} has been verified and added to your wallet balance.`,
        type: "transaction",
        priority: "high",
        actionUrl: "/dashboard" // Direct them to see their new balance
      });
    }

    console.log(`Transaction ${transactionId} approved successfully.`);
  } catch (error) {
    console.error("Failed to approve transaction:", error);
  }

  // 5️⃣ Redirect back to admin dashboard
  return new Response(null, { status: 303, headers: { Location: "/dashboard/admin" } });
}
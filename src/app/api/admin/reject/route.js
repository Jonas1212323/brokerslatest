import Transaction from "@/app/models/Transaction.js";
import sequelize from "@/app/lib/sequelize.js";
import { getUser } from "../../../api/lib/auth.js";
import { sendNotification } from "../../lib/notificationHelper.js";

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
    let rejectedAmount = 0;

    // 3️⃣ Use transaction for safety
    await sequelize.transaction(async (t) => {
      const transactionRecord = await Transaction.findByPk(transactionId, { transaction: t });
      if (!transactionRecord) {
        throw new Error("Transaction not found");
      }

      if (transactionRecord.status === "pending") {
        // Capture data for notification before updating
        targetUserId = transactionRecord.userId;
        rejectedAmount = transactionRecord.amount;

        transactionRecord.status = "failed";
        await transactionRecord.save({ transaction: t });
        console.log(`Transaction ${transactionId} rejected successfully.`);
      }
    });

    // 4️⃣ TRIGGER REJECTION NOTIFICATION
    if (targetUserId) {
      await sendNotification({
        userId: targetUserId,
        title: "Deposit Rejected ❌",
        message: `Your deposit of $${parseFloat(rejectedAmount).toLocaleString()} could not be verified and has been marked as failed. Please contact support or check your proof of payment and try again.`,
        type: "security", // Used security here to grab attention
        priority: "high",
        actionUrl: "/dashboard/transactions"
      });
    }

  } catch (error) {
    console.error("Failed to reject transaction:", error);
  }

  // 5️⃣ Redirect back to admin dashboard
  return new Response(null, { status: 303, headers: { Location: "/dashboard/admin" } });
}
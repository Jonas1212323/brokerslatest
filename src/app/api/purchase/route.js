import {Wallet, Transaction, UserPurchase} from "@/app/models"; // ✅ import from index for associations
import sequelize from "@/app/lib/sequelize";
import { v4 as uuidv4 } from "uuid";
import fs from "fs";
import path from "path";
import { getUser } from "../../api/lib/auth";
import { sendNotification } from "../lib/notificationHelper"; // Your working path

export async function POST(req) {
  try {
    const user = await getUser();
    if (!user || !user.id) {
      return new Response(JSON.stringify({ error: "Unauthorized. Please log in again." }), { status: 401 });
    }

    const { itemType, itemId, amount: requestedAmount } = await req.json();
    const userId = user.id;

    // 1. Validation for allowed categories
    const allowedTypes = ["investments", "cryptoinvestments", "subscriptions", "bots", "copytrades", "earlybirds"];
    if (!allowedTypes.includes(itemType)) {
      return new Response(JSON.stringify({ error: "Invalid item category" }), { status: 400 });
    }

    // 2. Load Data from JSON
    const filePath = path.join(process.cwd(), "data", `${itemType}.json`);
    if (!fs.existsSync(filePath)) {
      return new Response(JSON.stringify({ error: `Data source for ${itemType} not found` }), { status: 500 });
    }

    const items = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    const item = items.find(i => Number(i.id) === Number(itemId));

    if (!item) {
      return new Response(JSON.stringify({ error: `Item not found` }), { status: 404 });
    }

    const isFlexiblePrice = ["investments", "bots", "copytrades", "cryptoinvestments","earlybirds"].includes(itemType);
    const finalCost = isFlexiblePrice ? Number(requestedAmount) : Number(item.price);

    if (isNaN(finalCost) || finalCost <= 0) {
      console.log(finalCost)
      return new Response(JSON.stringify({ error: "Invalid transaction amount" }), { status: 400 });
    }

    // 3. Database Transaction
    const result = await sequelize.transaction(async (t) => {
      const wallet = await Wallet.findOne({ where: { userId }, transaction: t });

      if (!wallet) throw new Error("Wallet not found.");

      // --- CASE: INSUFFICIENT FUNDS ---
      if (Number(wallet.balance) < finalCost) {
        await Transaction.create({
          userId,
          amount: finalCost,
          type: "debit",
          status: "failed",
          description: `Insufficient funds for ${item.name}`,
          referenceId: uuidv4(),
        }, { transaction: t });

        // Trigger Failure Notification
        await sendNotification({
          userId,
          title: "Purchase Failed ❌",
          message: `Your attempt to purchase ${item.name} for $${finalCost.toLocaleString()} failed due to insufficient funds. Please top up your wallet.`,
          type: "security",
          priority: "medium",
          actionUrl: "/dashboard/deposit"
        });

        const errorPayload = JSON.stringify({
          error: "Insufficient funds",
          redirect: "/dashboard/deposit",
          needed: finalCost - Number(wallet.balance)
        });
        throw new Error(errorPayload);
      }

      // Deduct Balance
      wallet.balance = Number(wallet.balance) - finalCost;
      await wallet.save({ transaction: t });

      // Create Transaction Record
      await Transaction.create({
        userId,
        amount: finalCost,
        type: "debit",
        status: "success",
        description: `Purchased ${item.name}`,
        referenceId: uuidv4(),
      }, { transaction: t });

      // 4. Calculate Dates
      let startDate = new Date();
      let endDate = null;
      let status = "active";

      const days = parseInt(item.duration_days || item.duration) || 30;
      endDate = new Date(Date.now() + (days * 24 * 60 * 60 * 1000));

      const userPurchase = await UserPurchase.create({
        userId,
        itemType,
        itemId: String(itemId),
        amount: finalCost,
        description: `${itemType}: ${item.name}`,
        startDate,
        endDate,
        status,
      }, { transaction: t });

      // --- CASE: SUCCESS NOTIFICATION ---
      await sendNotification({
        userId,
        title: "Investment Active! 🚀",
        message: `Congrats! Your purchase of ${item.name} is now active. Your ${itemType} will yield returns until ${endDate.toLocaleDateString()}.`,
        type: "investment",
        priority: "high",
        actionUrl: "/dashboard/my-investments"
      });

      return {
        success: true,
        message: "Purchase successful",
        newBalance: wallet.balance,
        purchaseId: userPurchase.id
      };
    });

    return new Response(JSON.stringify(result), { status: 200 });

  } catch (err) {
    try {
      const parsedError = JSON.parse(err.message);
      return new Response(JSON.stringify(parsedError), { status: 402 });
    } catch (e) {
      return new Response(JSON.stringify({ error: err.message }), { status: 400 });
    }
  }
}
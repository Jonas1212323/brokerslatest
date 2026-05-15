import {Wallet, Transaction} from "@/app/models";
import sequelize from "@/app/lib/sequelize";
import { v4 as uuidv4 } from "uuid";

export async function POST(req) {
  try {
    const { userId, amount, description } = await req.json();

    if (!userId || !amount) {
      return new Response(JSON.stringify({ error: "User ID and amount required" }), { status: 400 });
    }

    const result = await sequelize.transaction(async (t) => {
      const wallet = await Wallet.findOne({ where: { userId }, transaction: t });
      if (!wallet) throw new Error("Wallet not found");

      if (parseFloat(wallet.balance) < parseFloat(amount)) {
        // Log failed debit
        await Transaction.create({
          userId,
          amount,
          type: "debit",
          status: "failed",
          description: description || "Debit attempt",
          referenceId: uuidv4(),
        }, { transaction: t });

        throw new Error("Insufficient funds");
      }

      // Subtract amount
      wallet.balance = parseFloat(wallet.balance) - parseFloat(amount);
      await wallet.save({ transaction: t });

      const transactionLog = await Transaction.create({
        userId,
        amount,
        type: "debit",
        status: "success",
        description: description || "Wallet debit",
        referenceId: uuidv4(),
      }, { transaction: t });

      return { wallet, transactionLog };
    });

    return new Response(JSON.stringify(result), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 400 });
  }
}
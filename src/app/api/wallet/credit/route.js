import sequelize from "@/app/lib/sequelize";
import {Wallet, Transaction} from "@/app/models";
import { v4 as uuidv4 } from "uuid";

export async function POST(req) {
  try {
    const { userId, amount } = await req.json();

    if (!userId || !amount) {
      return new Response(JSON.stringify({ error: "User ID and amount required" }), { status: 400 });
    }

    const result = await sequelize.transaction(async (t) => {
      // Find the user's wallet
      const wallet = await Wallet.findOne({ where: { userId }, transaction: t });
      if (!wallet) throw new Error("Wallet not found");

      // Add the deposit amount
      wallet.balance = parseFloat(wallet.balance) + parseFloat(amount);
      await wallet.save({ transaction: t });

      // Log the transaction
      const transactionLog = await Transaction.create({
        userId,
        amount,
        type: "credit",
        status: "success",
        description: "Wallet deposit",
        referenceId: uuidv4(),
      }, { transaction: t });

      return { wallet, transactionLog };
    });

    return new Response(JSON.stringify(result), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 400 });
  }
}
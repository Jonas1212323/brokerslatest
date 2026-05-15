import { Wallet } from "@/app/models";
import { getUser } from "./auth"; // your existing auth helper

/**
 * Fetch the current logged-in user's wallet
 * @param {RequestCookies} cookies optional, default uses server-side cookies
 * @returns {Promise<{ balance: number, currency: string }>}
 */
export default async function getWallet() {
  // 1️⃣ Get the logged-in user from cookies/session
  const user = await getUser(); // assumes getUser reads cookies/session
  if (!user) {
    return { balance: 0, currency: "USD" }; // default for unauthenticated
  }

  // 2️⃣ Fetch the user's wallet
  const wallet = await Wallet.findOne({ where: { userId: user.id } });

  if (!wallet) {
    // Optional: create a wallet if it doesn’t exist
    return { balance: 0, currency: "USD" };
  }

  // 3️⃣ Return balance as number (parse DECIMAL string)
  return {
    balance: parseFloat(wallet.balance),
    currency: wallet.currency,
  };
}
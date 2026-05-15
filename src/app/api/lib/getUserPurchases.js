import {UserPurchase} from "@/app/models"
import { getUser } from "./auth.js";

export async function getUserPurchases() {
  const authUser = await getUser();
  
  if (!authUser) {
    console.log("❌ AUTH FAILED: No user found in session");
    return null;
  }

  console.log(`🔍 FETCHING: Searching for purchases for User ID: ${authUser.id}`);

  try {
    const purchases = await UserPurchase.findAll({
      where: { userId: authUser.id },
      order: [["createdAt", "DESC"]],
      // Removing raw: true temporarily to see if it's a serialization issue
    });

    if (!purchases || purchases.length === 0) {
      console.log("⚠️ DB SUCCESS: Query ran but returned 0 results.");
      return [];
    }

    console.log(`✅ SUCCESS: Found ${purchases.length} records.`);
    
    // Manually map to plain objects to ensure Next.js can handle them
    return purchases.map(p => p.get({ plain: true }));

  } catch (error) {
    console.error("🚨 DATABASE ERROR:", error.message);
    return [];
  }
}
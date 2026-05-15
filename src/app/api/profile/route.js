import {User, Wallet} from "@/app/models"; // ✅ import from index for associations
import jwt from "jsonwebtoken";
// Import the other models as well

import { cookies } from "next/headers";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Fetch user and "nest" the subscription data
    const user = await User.findOne({
      where: { id: decoded.userId },
      attributes: ['id', 'name', 'email'], // Only return safe fields
      include: [
        {
          model: Wallet,
          as: "wallet", // Must match the `as` in the association
          attributes: ["id", "balance", "currency"]
        }
      ]
    });

    if (!user) {
      return new Response(JSON.stringify({ error: "User not found" }), { status: 404 });
    }

    return new Response(JSON.stringify(user), { status: 200 });
  } catch (error) {
    console.error("JWT Verification Error:", error.message);
    return new Response(JSON.stringify({ error: "Invalid token" }), { status: 401 });
  }
}
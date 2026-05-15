import { NextResponse } from "next/server";
import { User, Wallet } from "@/app/models/index.js"; // Import from your association file
import { getUser } from "@/app/api/lib/auth.js";

export async function GET() {
  try {
    // 1. Security check: Ensure only admins can access this list
    const admin = await getUser();
    if (!admin || admin.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2. Fetch all users and include their wallet balance
    const users = await User.findAll({
      attributes: ["id", "name", "email", "country", "role", "createdAt"],
      include: [
        {
          model: Wallet,
          as: "wallet", // Matches the 'as' alias in your association file
          attributes: ["balance", "currency"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    // 3. Return the data
    return NextResponse.json(users);
  } catch (error) {
    console.error("Error fetching users and wallets:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
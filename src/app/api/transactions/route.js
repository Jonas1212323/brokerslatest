import {Transaction} from "@/app/models";
import { getUser } from "../lib/auth";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // 1. Authenticate User
    const user = await getUser();
    if (!user || !user.id) {
      return NextResponse.json(
        { error: "Unauthorized. Please log in." }, 
        { status: 401 }
      );
    }

    // 2. Fetch Transactions for the specific user
    const transactions = await Transaction.findAll({
      where: { userId: user.id },
      order: [["createdAt", "DESC"]], // Newest first
      // Optional: limit: 50, // Best practice for performance
    });

    // 3. Return the data
    return NextResponse.json(transactions, { status: 200 });

  } catch (error) {
    console.error("Fetch Transactions Error:", error);
    return NextResponse.json(
      { error: "Failed to load transaction history." }, 
      { status: 500 }
    );
  }
}
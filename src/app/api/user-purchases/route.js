import { getUserPurchases } from "@/app/api/lib/getUserPurchases"; 
import { NextResponse } from "next/server";

// This MUST be named exactly 'GET'
export async function GET() {
  try {
    const purchases = await getUserPurchases();
    
    // If the helper returned null (likely auth failed)
    if (!purchases) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Return the data as JSON
    return NextResponse.json(purchases);
  } catch (error) {
    console.error("Route Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
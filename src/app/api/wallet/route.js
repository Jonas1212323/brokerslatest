import getWallet from "../lib/getWallet";
import { NextResponse } from "next/server";

export async function GET() {
  
  try {
    const wallet = await getWallet();
    return NextResponse.json(wallet);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
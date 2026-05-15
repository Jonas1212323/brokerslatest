import {UserMessage} from "@/app/models"
import { NextResponse } from "next/server";
import { getUser } from "../../lib/auth.js"; 

export async function POST(req) {
  try {
    const user = await getUser();
    
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { subject, message } = await req.json();

    // Create the record
    const newMessage = await UserMessage.create({
      subject,
      message,
      userId: user.id // Pulled from your auth helper
    });

    return NextResponse.json(newMessage, { status: 201 });
  } catch (error) {
    console.error("Database Error:", error.message);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
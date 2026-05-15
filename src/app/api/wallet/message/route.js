import {UserMessage} from "@/app/models"; // Ensure this is imported from your models index
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function GET() {
  try {
    // FIX: Await cookies() for Next.js 15+ compatibility
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Verify token using standard jsonwebtoken
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Check if the role is admin
    if (decoded.role !== "admin") {
      return NextResponse.json({ error: "Access Denied" }, { status: 403 });
    }

    // Sequelize fetch: ordered by newest first
    // Ensure UserMessage is imported correctly from your models folder
    const messages = await UserMessage.findAll({
      order: [['createdAt', 'DESC']],
    });

    return NextResponse.json(messages, { status: 200 });
  } catch (error) {
    console.error("Admin Support API Error:", error);
    // Handle JWT expiration specifically if needed
    if (error.name === 'TokenExpiredError') {
      return NextResponse.json({ error: "Session Expired" }, { status: 401 });
    }
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
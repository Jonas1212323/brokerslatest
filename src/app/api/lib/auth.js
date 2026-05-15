// src/app/lib/auth.js
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function getUser() {
  const cookieStore = await cookies(); 
  const token = cookieStore.get("token")?.value;

  if (!token) return null;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Normalize the ID: check for .id or .userId or .sub
    return {
      ...decoded,
      id: decoded.id || decoded.userId || decoded.sub 
    };
  } catch (error) {
    console.error("JWT Verification Error:", error.message);
    return null;
  }
}
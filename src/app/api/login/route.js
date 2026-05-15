import {User} from "@/app/models"
import bcrypt from "bcryptjs";
import sequelize from "../../lib/sequelize";
import jwt from "jsonwebtoken";
import { sendNotification } from "../lib/notificationHelper";

export async function POST(req) {
  const { email, password, rememberMe } = await req.json();

  if (!email || !password) {
    return new Response(JSON.stringify({ error: "Credentials required" }), { status: 400 });
  }

  const user = await User.findOne({ where: { email } });
  if (!user) {
    return new Response(JSON.stringify({ error: "Access denied: Account not found" }), { status: 404 });
  }

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    return new Response(JSON.stringify({ error: "Account or Password is incorrect" }), { status: 401 });
  }

  // Set expiration based on "Remember Node"
  const expireTime = rememberMe ? "30d" : "1d";
  const cookieMaxAge = rememberMe ? 30 * 24 * 60 * 60 : 86400;

  await sendNotification({
    userId: user.id,
    title: "Security Alert: Session Initiated",
    message: `A login was detected at ${new Date().toLocaleString()}. Remember Node: ${rememberMe ? 'YES' : 'NO'}`,
    type: "security",
    priority: "high"
  });

  const token = jwt.sign(
    { userId: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: expireTime }
  );

  return new Response(
    JSON.stringify({ message: "Login successful" }),
    {
      status: 200,
      headers: {
        "Set-Cookie": `token=${token}; HttpOnly; Path=/; Max-Age=${cookieMaxAge}; SameSite=Strict; Secure=${process.env.NODE_ENV === "production"}`
      }
    }
  );
}
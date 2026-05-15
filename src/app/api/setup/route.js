// src/app/api/setup-db/route.js
import { initDb } from "../../lib/initDb.js";

export async function GET() {
  await initDb();

  return Response.json({ message: "Database initialized" });
}
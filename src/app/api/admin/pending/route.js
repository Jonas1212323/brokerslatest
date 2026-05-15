import Transaction from "@/app/models/Transaction.js";
import User from "@/app/models/User.js";
import { getUser } from "../../lib/auth";

export async function GET(req) {
  try {
    const user = getUser(req);

    // 🔐 Auth checks
    if (!user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
      });
    }

    if (user.role !== "admin") {
      return new Response(JSON.stringify({ error: "Forbidden" }), {
        status: 403,
      });
    }

    const pending = await Transaction.findAll({
      where: { status: "pending" },
      include: [
        {
          model: User,
          as: "user",
          attributes: ["name", "email"],
        },
      ],
      attributes: [
        "id",
        "amount",
        "description",
        "status",
        "createdAt",
      ], // ✅ limit fields
      order: [["createdAt", "DESC"]],
    });

    return new Response(JSON.stringify(pending), { status: 200 });

  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Failed to fetch transactions" }),
      { status: 500 }
    );
  }
}
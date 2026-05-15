import {Notification} from "@/app/models"; // Ensure this is imported from your models index
import sequelize from "../../lib/sequelize.js"; // Added missing import
import { NextResponse } from "next/server";
import { getUser } from "../lib/auth.js";

export async function GET() {
  try {
    const user = await getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Ensure table exists (usually handled at app start, but safe for dev)

    // Run these in parallel for better performance
    const [notifications, unreadCount] = await Promise.all([
      Notification.findAll({
        where: { userId: user.id },
        order: [["createdAt", "DESC"]],
        limit: 20,
        attributes: ['id', 'title', 'message', 'type', 'isRead', 'createdAt', 'actionUrl']
      }),
      Notification.count({
        where: { userId: user.id, isRead: false }
      })
    ]);

    return NextResponse.json({
      notifications,
      unreadCount, // Super helpful for the UI "Bell" badge
    });
  } catch (error) {
    console.error("Fetch Notifications Error:", error);
    return NextResponse.json({ error: "Server Error" }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const user = await getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await req.json().catch(() => ({}));

    if (id) {
      // Mark a single notification as read
      await Notification.update(
        { isRead: true },
        { where: { id, userId: user.id } }
      );
    } else {
      // Mark all as read if no ID provided
      await Notification.update(
        { isRead: true },
        { where: { userId: user.id, isRead: false } }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Update Notification Error:", error);
    return NextResponse.json({ error: "Update Error" }, { status: 500 });
  }
}
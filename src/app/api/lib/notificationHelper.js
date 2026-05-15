import { Notification } from "@/app/models";

/**
 * Custom Notification Dispatcher
 * Call this from any route with specific strings.
 */
export async function sendNotification({ 
  userId, 
  title, 
  message, 
  type = "system", 
  priority = "low", 
  actionUrl = null 
}) {
  try {
    const notif = await Notification.create({
      userId,
      title,
      message,
      type,
      priority,
      actionUrl,
      createdAt: new Date(),
    });

    return notif;
  } catch (error) {
    console.error("[Notification Error]:", error);
    return null;
  }
}
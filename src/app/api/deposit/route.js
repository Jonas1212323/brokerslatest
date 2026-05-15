import Transaction from "@/app/models/Transaction";
import { v4 as uuidv4 } from "uuid";
import { getUser } from "@/app/api/lib/auth";
import { sendNotification } from "../lib/notificationHelper"; // Following your working path

export async function POST(req) {
  try {
    const user = await getUser();
    if (!user) return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });

    const data = await req.formData();
    
    const amount = data.get("amount");
    const asset = data.get("asset");
    const network = data.get("network");
    // const proofFile = data.get("proof"); // Handled by your storage logic

    // Basic validation
    if (!amount || isNaN(amount)) {
      return new Response(JSON.stringify({ error: "Invalid amount" }), { status: 400 });
    }

    // 1. Create the transaction record
    const transaction = await Transaction.create({
      userId: user.id,
      amount: Number(amount),
      type: "credit",
      status: "pending",
      description: `Deposit via ${asset.toUpperCase()} (${network})`,
      referenceId: uuidv4(),
    });

    // 2. Extract IP for the notification record
    const forwarded = req.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(',')[0] : "127.0.0.1";

    // 3. Trigger the Notification
    await sendNotification({
      userId: user.id,
      title: "Deposit Received (Pending)",
      message: `Your deposit request for $${Number(amount).toLocaleString()} via ${asset.toUpperCase()} has been submitted successfully. Our team is verifying your proof of payment. IP: ${ip}`,
      type: "transaction",
      priority: "medium",
      actionUrl: "/dashboard/transactions" // Directs them to check the status
    });

    return new Response(JSON.stringify({ success: true, transaction }), { status: 201 });

  } catch (err) {
    console.error("Deposit Route Error:", err.message);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), { status: 500 });
  }
}
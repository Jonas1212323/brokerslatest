import { Wallet } from "@/app/models/index.js";
import { getUser } from "@/app/api/lib/auth.js";

export async function POST(req) {
  const admin = await getUser();
  
  if (!admin || admin.role !== "admin") {
    return new Response("Unauthorized", { status: 401 });
  }

  try {
    const formData = await req.formData();
    const userId = formData.get("userId");
    const newBalance = formData.get("newBalance");

    if (!userId || isNaN(newBalance)) {
      throw new Error("Invalid Input Parameters");
    }

    await Wallet.update(
      { balance: parseFloat(newBalance).toFixed(2) },
      { where: { userId } }
    );

    // Redirect specifically back to the Users management page
    return new Response(null, { 
      status: 303, 
      headers: { Location: "/dashboard/admin/users" } 
    });
    
  } catch (error) {
    console.error("Critical Update Failure:", error);
    return new Response("Update failed", { status: 500 });
  }
}
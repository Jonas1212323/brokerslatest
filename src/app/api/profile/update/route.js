
import {User} from "@/app/models"; // Ensure this is imported from your models index
import { NextResponse } from "next/server";
import { getUser } from "../../lib/auth"; 
// import sequelize from "@/lib/sequalize"; // Your existing file

export async function PUT(req) {
  try {
    const user = await getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();

    // Perform the update using the Model
    await User.update(
      { 
        name: body.name, 
        email: body.email, 
        phone: body.phone, 
        country: body.country 
      },
      { where: { id: user.id } }
    );

    return NextResponse.json({ message: "Dossier Synchronized" });
  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json({ error: "Internal Protocol Error" }, { status: 500 });
  }
}
import {User,Wallet} from "@/app/models"; // ✅ import from index for associations
import bcrypt from "bcryptjs";
import sequelize from "../../lib/sequelize";

export async function POST(req) {
  try {
    const { name, email, password, phone, country } = await req.json();

    // 1. Strict Validation: Check for ALL required fields
    if (!name || !email || !password || !phone || !country) {
      return new Response(
        JSON.stringify({ 
          error: "Full Name, Email, Password, Phone, and Country are all required." 
        }),
        { status: 400 }
      );
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    // 2. Atomic Transaction
    const result = await sequelize.transaction(async (t) => {
      // Create user with mandatory fields
      const user = await User.create(
        { 
          name, 
          email, 
          password: hashedPassword,
          phone,   // No longer defaulting to null
          country, // No longer defaulting to null
          profileImage: null // This remains optional
        },
        { transaction: t }
      );

      // Create wallet linked to the new user
      const wallet = await Wallet.create(
        { userId: user.id, balance: 0 },
        { transaction: t }
      );

      return { user, wallet };
    });

    const { user } = result;

    return new Response(
      JSON.stringify({
        message: "User registered successfully",
        user: { 
          id: user.id, 
          name: user.name, 
          email: user.email,
          phone: user.phone,
          country: user.country
        },
      }),
      { status: 201 }
    );
  } catch (err) {
    console.error("Registration Error:", err);
    
    // Check for Sequelize Unique Constraint Error (e.g., Email exists)
    const errorMessage = err.name === 'SequelizeUniqueConstraintError' 
      ? "This email address is already registered." 
      : "Database error. Please ensure all fields are filled correctly.";

    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 400 }
    );
  }
}
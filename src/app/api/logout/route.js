import { clearSession } from "../lib/logout"; // Adjust path if needed
import { NextResponse } from "next/server";
import sequelize from "../../lib/sequelize";
export async function POST() {
  try {
    // No need to pass anything into clearSession() now
    await clearSession();

    const response = NextResponse.json(
      { success: true },
      { status: 200 }
    );

    // This header helps ensure the browser doesn't show old data on "Back"
    response.headers.set("Clear-Site-Data", '"cookies", "storage"');

    return response;
  } catch (error) {
    console.error("Logout Route Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
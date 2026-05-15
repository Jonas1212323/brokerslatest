import { cookies } from "next/headers";

export async function clearSession() {
  // We grab the cookie store directly here
  const cookieStore = await cookies();

  // Now 'set' will work because cookieStore is defined
  cookieStore.set("session", "", {
    path: "/",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: new Date(0), // Jan 1, 1970
    maxAge: 0,            // Delete immediately
  });
}
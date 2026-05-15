import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function GET() {
  try {
    // 1. Await the cookies() function
    const cookieStore = await cookies();
    
    // 2. Now .get() will work correctly
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return new Response(
        JSON.stringify({ authenticated: false, message: "No token found" }), 
        { status: 401 }
      );
    }

    // 3. Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    return new Response(
      JSON.stringify({ 
        authenticated: true, 
        user: { id: decoded.userId, role: decoded.role } 
      }), 
      { status: 200 }
    );

  } catch (err) {
    // If token is expired or invalid
    return new Response(
      JSON.stringify({ authenticated: false, error: "Session expired" }), 
      { status: 401 }
    );
  }
}
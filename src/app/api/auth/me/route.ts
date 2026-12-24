
import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import User from "@/models/User";

export async function GET(request: NextRequest) {
  try {
    // 1. Get JWT from cookie
    const token = request.cookies.get("auth_token")?.value;

    if (!token) {
      return NextResponse.json(
        {
          success: false,
          message: "Not authenticated",
        },
        { status: 401 }
      );
    }

    // 2. Verify JWT
    const payload = await verifyToken(token);

    if (!payload || !payload.sub) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid or expired token",
        },
        { status: 401 }
      );
    }

    // 3. Connect to MongoDB
    await connectDB();

    // 4. Find user in database
    const user = await User.findById(payload.sub).select(
      "-password"
    );

    if (!user || !user.isActive) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found or inactive",
        },
        { status: 401 }
      );
    }

    // 5. Return authenticated user
    return NextResponse.json(
      {
        success: true,
        message: "Authenticated user found",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Get current user error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to get current user",
      },
      { status: 500 }
    );
  }
}

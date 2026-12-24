
import { NextRequest } from "next/server";

import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import User, { IUser } from "@/models/User";

export async function getCurrentUser(
  request: NextRequest
): Promise<IUser | null> {
  try {
    // 1. Get authentication cookie
    const token = request.cookies.get("auth_token")?.value;

    if (!token) {
      return null;
    }

    // 2. Verify JWT
    const payload = await verifyToken(token);

    if (!payload || !payload.sub) {
      return null;
    }

    // 3. Connect to MongoDB
    await connectDB();

    // 4. Find user
    const user = await User.findById(payload.sub);

    if (!user || !user.isActive) {
      return null;
    }

    // 5. Return authenticated user
    return user;
  } catch (error) {
    console.error("Get current user error:", error);
    return null;
  }
}

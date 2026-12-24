
import { NextRequest, NextResponse } from "next/server";

import { authorize } from "@/lib/authorize";

export async function GET(request: NextRequest) {
  // Only admin users can access this API
  const auth = await authorize(request, ["admin"]);

  if (!auth.success) {
    return NextResponse.json(
      {
        success: false,
        message: auth.message,
      },
      { status: auth.status }
    );
  }

  return NextResponse.json({
    success: true,
    message: "Admin dashboard accessed successfully",
    user: {
      id: auth.user._id,
      name: auth.user.name,
      email: auth.user.email,
      role: auth.user.role,
    },
  });
}

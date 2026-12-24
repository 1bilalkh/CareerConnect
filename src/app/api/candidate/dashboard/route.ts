
import { NextRequest, NextResponse } from "next/server";

import { authorize } from "@/lib/authorize";

export async function GET(request: NextRequest) {
  // Allow candidates only
  const auth = await authorize(request, ["candidate"]);

  if (!auth.success) {
    return NextResponse.json(
      {
        success: false,
        message: auth.message,
      },
      { status: auth.status }
    );
  }

  // Candidate is authorized
  return NextResponse.json({
    success: true,
    message: "Candidate dashboard accessed successfully",
    user: {
      id: auth.user._id,
      name: auth.user.name,
      email: auth.user.email,
      role: auth.user.role,
    },
  });
}

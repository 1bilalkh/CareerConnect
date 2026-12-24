
import { NextRequest } from "next/server";

import { getCurrentUser } from "@/lib/get-current-user";
import { IUser } from "@/models/User";

export type UserRole = "candidate" | "employer" | "admin";

type AuthResult =
  | {
      success: true;
      user: IUser;
    }
  | {
      success: false;
      status: 401 | 403;
      message: string;
    };

export async function authorize(
  request: NextRequest,
  allowedRoles: UserRole[]
): Promise<AuthResult> {
  // 1. Get logged-in user
  const user = await getCurrentUser(request);

  // 2. Check authentication
  if (!user) {
    return {
      success: false,
      status: 401,
      message: "Authentication required",
    };
  }

  // 3. Check user role
  if (!allowedRoles.includes(user.role)) {
    return {
      success: false,
      status: 403,
      message: "You do not have permission to access this resource",
    };
  }

  // 4. Authorized
  return {
    success: true,
    user,
  };
}

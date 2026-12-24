
import { SignJWT, jwtVerify } from "jose";

const getJWTSecret = () => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is missing in .env.local");
  }

  return new TextEncoder().encode(secret);
};

// Generate JWT token
export async function createToken(userId: string, role: string) {
  const token = await new SignJWT({ role })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getJWTSecret());

  return token;
}

// Verify JWT token
export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, getJWTSecret());
    return payload;
  } catch {
    return null;
  }
}

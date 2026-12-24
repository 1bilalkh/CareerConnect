import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";

export async function GET() {
  try {
    const connection = await connectDB();

    return NextResponse.json({
      success: true,
      message: "MongoDB connected successfully!",
      database: connection.name,
      readyState: connection.readyState,
    });
  } catch (error) {
    console.error("MongoDB Test API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "MongoDB connection failed",
        error: error instanceof Error ? error.message : String(error),
        code:
          typeof error === "object" && error !== null && "code" in error
            ? error.code
            : "UNKNOWN",
      },
      { status: 500 }
    );
  }
}
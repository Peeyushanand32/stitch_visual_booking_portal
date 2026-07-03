import { NextRequest, NextResponse } from "next/server";
import { getAvailableSlots } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const date = searchParams.get("date");
    const specialization = searchParams.get("specialization");

    if (!date || !specialization) {
      return NextResponse.json(
        { error: "Missing required parameters: date and specialization" },
        { status: 400 }
      );
    }

    const availableSlots = getAvailableSlots(date, specialization);
    return NextResponse.json({ slots: availableSlots });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to fetch slots" },
      { status: 500 }
    );
  }
}

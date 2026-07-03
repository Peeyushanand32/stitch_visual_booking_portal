import { NextRequest, NextResponse } from "next/server";
import { updateAppointmentStatus } from "@/lib/db";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { status } = body;

    if (!status || !["pending", "confirmed", "cancelled"].includes(status)) {
      return NextResponse.json(
        { error: "Invalid status value. Must be 'pending', 'confirmed', or 'cancelled'." },
        { status: 400 }
      );
    }

    const updatedApt = updateAppointmentStatus(id, status);
    return NextResponse.json(updatedApt);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to update appointment" },
      { status: 400 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import { getAppointments, addAppointment } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const appointments = getAppointments();
    return NextResponse.json(appointments);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to retrieve appointments" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      patientName, 
      phone, 
      age, 
      weight, 
      gender, 
      email, 
      city, 
      specialization, 
      date, 
      slot, 
      symptoms 
    } = body;

    // Validate inputs
    if (!patientName || !phone || !age || !weight || !gender || !city || !specialization || !date || !slot) {
      return NextResponse.json(
        { error: "Missing required appointment fields. Please ensure Name, Age, Weight, Gender, Mobile, City, Condition, Date, and Timeslot are provided." },
        { status: 400 }
      );
    }

    const newApt = addAppointment({
      patientName,
      phone,
      age: parseInt(age),
      weight,
      gender,
      email: email || "",
      city,
      specialization,
      date,
      slot,
      symptoms: symptoms || ""
    });

    // Sync with Google Sheets Apps Script Web App
    try {
      const googleScriptUrl = process.env.GOOGLE_SCRIPT_URL || "https://script.google.com/macros/s/AKfycbwT5wpJOtuSy2mes-1R_B1sub-DDxzpOeByb98Da7GI9Q_pxSJwn6Yk-vkOTDR40IWj9g/exec";
      const queryParams = new URLSearchParams({
        id: newApt.id,
        patientName: newApt.patientName,
        phone: newApt.phone,
        age: newApt.age.toString(),
        weight: newApt.weight,
        gender: newApt.gender,
        email: newApt.email || "",
        city: newApt.city,
        specialization: newApt.specialization,
        date: newApt.date,
        slot: newApt.slot,
        symptoms: newApt.symptoms || "",
        status: newApt.status,
        createdAt: newApt.createdAt
      });

      await fetch(`${googleScriptUrl}?${queryParams.toString()}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newApt),
      });
    } catch (e) {
      console.error("Failed to sync with Google Sheets:", e);
    }

    return NextResponse.json(newApt, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to book appointment" },
      { status: 400 }
    );
  }
}

import fs from "fs";
import path from "path";

const DB_FILE = path.join(process.cwd(), "appointments.json");

export interface Appointment {
  id: string;
  patientName: string;
  phone: string;
  age: number;
  weight: string;
  gender: string;
  email: string;
  city: string;
  specialization: string;
  date: string; // YYYY-MM-DD
  slot: string;  // e.g., "10:00 AM - 11:00 AM"
  symptoms: string;
  status: "pending" | "confirmed" | "cancelled";
  createdAt: string;
}

const DEFAULT_SLOTS = [
  "09:00 AM - 10:00 AM",
  "10:00 AM - 11:00 AM",
  "11:00 AM - 12:00 PM",
  "02:00 PM - 03:00 PM",
  "03:00 PM - 04:00 PM",
  "04:00 PM - 05:00 PM"
];

const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: "apt_1",
    patientName: "Rajesh Kumar",
    phone: "9876543210",
    age: 45,
    weight: "72 kg",
    gender: "male",
    email: "rajesh.kumar@gmail.com",
    city: "Jhansi",
    specialization: "Sciatica",
    date: new Date(Date.now() + 86400000).toISOString().split("T")[0], // Tomorrow
    slot: "10:00 AM - 11:00 AM",
    symptoms: "Severe lower back pain radiating down the left leg for 3 weeks.",
    status: "confirmed",
    createdAt: new Date().toISOString()
  },
  {
    id: "apt_2",
    patientName: "Priyanka Sharma",
    phone: "8765432109",
    age: 32,
    weight: "58 kg",
    gender: "female",
    email: "priyanka.s@gmail.com",
    city: "Gwalior",
    specialization: "Thyroid",
    date: new Date(Date.now() + 86400000).toISOString().split("T")[0],
    slot: "11:00 AM - 12:00 PM",
    symptoms: "Fatigue, unexplained weight gain, and neck swelling.",
    status: "pending",
    createdAt: new Date(Date.now() - 3600000).toISOString() // 1 hour ago
  },
  {
    id: "apt_3",
    patientName: "Aman Gupta",
    phone: "7654321098",
    age: 28,
    weight: "65 kg",
    gender: "male",
    email: "aman.g@outlook.com",
    city: "Jhansi",
    specialization: "Asthma",
    date: new Date(Date.now() + 172800000).toISOString().split("T")[0], // Day after tomorrow
    slot: "02:00 PM - 03:00 PM",
    symptoms: "Shortness of breath and wheezing during exercise.",
    status: "confirmed",
    createdAt: new Date(Date.now() - 7200000).toISOString() // 2 hours ago
  }
];

function readDb(): Appointment[] {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(INITIAL_APPOINTMENTS, null, 2), "utf8");
      return INITIAL_APPOINTMENTS;
    }
    const data = fs.readFileSync(DB_FILE, "utf8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Database read error:", error);
    return INITIAL_APPOINTMENTS;
  }
}

function writeDb(data: Appointment[]) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf8");
  } catch (error) {
    console.error("Database write error:", error);
  }
}

export function getAppointments(): Appointment[] {
  return readDb();
}

export function addAppointment(appointment: Omit<Appointment, "id" | "status" | "createdAt">): Appointment {
  const appointments = readDb();
  
  // Check if slot is already booked for this specialization on this date
  const isBooked = appointments.some(
    (apt) =>
      apt.date === appointment.date &&
      apt.slot === appointment.slot &&
      apt.specialization === appointment.specialization &&
      apt.status !== "cancelled"
  );

  if (isBooked) {
    throw new Error("This slot has already been booked. Please choose another slot.");
  }

  const newApt: Appointment = {
    ...appointment,
    id: "apt_" + Math.random().toString(36).substr(2, 9),
    status: "pending",
    createdAt: new Date().toISOString()
  };

  appointments.push(newApt);
  writeDb(appointments);
  return newApt;
}

export function updateAppointmentStatus(id: string, status: "pending" | "confirmed" | "cancelled"): Appointment {
  const appointments = readDb();
  const index = appointments.findIndex((apt) => apt.id === id);
  if (index === -1) {
    throw new Error("Appointment not found");
  }
  appointments[index].status = status;
  writeDb(appointments);
  return appointments[index];
}

export function getAvailableSlots(date: string, specialization: string): string[] {
  const appointments = readDb();
  
  const bookedSlots = appointments
    .filter(
      (apt) =>
        apt.date === date &&
        apt.specialization === specialization &&
        apt.status !== "cancelled"
    )
    .map((apt) => apt.slot);

  return DEFAULT_SLOTS.filter((slot) => !bookedSlots.includes(slot));
}

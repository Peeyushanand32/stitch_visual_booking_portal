"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  Users, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Search, 
  Filter, 
  FileSpreadsheet, 
  RefreshCw,
  TrendingUp,
  Settings
} from "lucide-react";
import { Appointment } from "@/lib/db";

export default function AdminDashboard() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  
  // Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [specFilter, setSpecFilter] = useState("all");

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/appointments");
      if (!res.ok) throw new Error("Could not fetch appointments database.");
      const data = await res.json();
      setAppointments(data);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to load database. Please try refreshing.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id: string, newStatus: "confirmed" | "cancelled") => {
    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus })
      });
      
      if (!res.ok) throw new Error("Failed to update status");
      
      // Update local state
      setAppointments((prev) =>
        prev.map((apt) => (apt.id === id ? { ...apt, status: newStatus } : apt))
      );
    } catch (err: any) {
      alert("Error: " + err.message);
    }
  };

  // Metrics calculation
  const totalBookings = appointments.length;
  const pendingCount = appointments.filter((a) => a.status === "pending").length;
  const confirmedCount = appointments.filter((a) => a.status === "confirmed").length;
  const cancelledCount = appointments.filter((a) => a.status === "cancelled").length;

  // Specialization statistics for custom chart
  const getSpecStats = () => {
    const counts: Record<string, number> = {};
    appointments.forEach((apt) => {
      counts[apt.specialization] = (counts[apt.specialization] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  };

  const specStats = getSpecStats();
  const maxSpecValue = specStats.length > 0 ? Math.max(...specStats.map((s) => s.value)) : 1;

  // Filtered appointments
  const filteredAppointments = appointments.filter((apt) => {
    const matchesSearch = 
      apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.phone.includes(searchTerm);
    const matchesStatus = statusFilter === "all" || apt.status === statusFilter;
    const matchesSpec = specFilter === "all" || apt.specialization === specFilter;
    return matchesSearch && matchesStatus && matchesSpec;
  });

  return (
    <div className="min-h-screen bg-surface-container-low flex flex-col pt-20">
      {/* Header Bar */}
      <div className="bg-white border-b border-outline-variant/30 py-4 px-6 md:px-16 flex items-center justify-between max-w-7xl mx-auto w-full rounded-b-2xl shadow-sm">
        <Link href="/" className="flex items-center gap-2 text-primary font-semibold hover:text-secondary transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Site</span>
        </Link>
        <span className="font-manrope font-bold text-primary text-lg flex items-center gap-2">
          <Settings className="w-5 h-5 animate-spin-slow" />
          Admin Analytics & Control
        </span>
        <button 
          onClick={fetchAppointments}
          className="p-2 border border-outline-variant/60 rounded-xl hover:bg-surface-container transition-colors cursor-pointer text-on-surface-variant"
          title="Refresh Data"
        >
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>

      <main className="max-w-7xl mx-auto w-full p-6 md:p-8 space-y-8 flex-grow">
        
        {/* Metric Summaries */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Total Bookings",
              value: totalBookings,
              icon: <Users className="w-6 h-6 text-primary" />,
              bg: "bg-primary-container/20 border-primary-container/30"
            },
            {
              title: "Pending Approval",
              value: pendingCount,
              icon: <Clock className="w-6 h-6 text-tertiary" />,
              bg: "bg-tertiary-container/20 border-tertiary-container/30"
            },
            {
              title: "Confirmed Visits",
              value: confirmedCount,
              icon: <CheckCircle2 className="w-6 h-6 text-secondary" />,
              bg: "bg-secondary-container/20 border-secondary-container/30"
            },
            {
              title: "Cancelled Vis.",
              value: cancelledCount,
              icon: <XCircle className="w-6 h-6 text-error" />,
              bg: "bg-error-container/20 border-error-container/30"
            }
          ].map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`p-6 rounded-2xl border bg-white shadow-sm flex items-center justify-between ${card.bg}`}
            >
              <div className="space-y-2">
                <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
                  {card.title}
                </span>
                <p className="text-3xl font-bold font-manrope text-on-surface">
                  {loading ? "..." : card.value}
                </p>
              </div>
              <div className="p-3 bg-white rounded-full shadow-inner border border-outline-variant/20">
                {card.icon}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dashboard Grid split into Table and Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Appointments Management Table (left 2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-outline-variant/30 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
              
              {/* Header and Live Sheet Sync */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h3 className="font-manrope text-lg font-bold text-primary">Appointment Log</h3>
                  <p className="text-xs text-on-surface-variant">Manage slots and visitor approvals below.</p>
                </div>

                <a 
                  href={process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL || "https://script.google.com/macros/s/AKfycbwT5wpJOtuSy2mes-1R_B1sub-DDxzpOeByb98Da7GI9Q_pxSJwn6Yk-vkOTDR40IWj9g/exec"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 bg-secondary hover:bg-secondary-container hover:text-on-secondary-container text-white text-xs font-semibold rounded-xl shadow-md shadow-secondary/15 transition-all"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>Open Google Sheets Database</span>
                </a>
              </div>

              {/* Filtering and Search Options */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-b border-outline-variant/20 py-4">
                
                {/* Search Bar */}
                <div className="relative">
                  <Search className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search name or phone..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-outline-variant/40 bg-surface-container-low font-worksans text-xs focus:border-secondary focus:ring-1 focus:ring-secondary outline-none text-on-surface"
                  />
                </div>

                {/* Status Filter */}
                <div className="relative">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-outline-variant/40 bg-surface-container-low font-worksans text-xs focus:border-secondary focus:ring-1 focus:ring-secondary outline-none text-on-surface appearance-none"
                  >
                    <option value="all">All Statuses</option>
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                {/* Spec Filter */}
                <div className="relative">
                  <select
                    value={specFilter}
                    onChange={(e) => setSpecFilter(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-outline-variant/40 bg-surface-container-low font-worksans text-xs focus:border-secondary focus:ring-1 focus:ring-secondary outline-none text-on-surface appearance-none"
                  >
                    <option value="all">All Specializations</option>
                    <option value="Sciatica">Sciatica</option>
                    <option value="Thyroid">Thyroid</option>
                    <option value="Fibroid">Fibroid</option>
                    <option value="Asthma">Asthma</option>
                    <option value="Migraine">Migraine</option>
                    <option value="Obesity">Obesity</option>
                    <option value="Joint Pain">Joint Pain</option>
                    <option value="PCOS">PCOS</option>
                  </select>
                </div>

              </div>

              {/* Table rendering */}
              <div className="overflow-x-auto">
                {loading ? (
                  <div className="py-20 text-center text-sm text-on-surface-variant animate-pulse font-worksans">
                    Loading appointments from local database...
                  </div>
                ) : filteredAppointments.length === 0 ? (
                  <div className="py-20 text-center text-sm text-on-surface-variant font-worksans font-medium">
                    No appointments match your filter criteria.
                  </div>
                ) : (
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-outline-variant/30 font-worksans text-[11px] font-bold text-on-surface-variant uppercase tracking-wider pb-3">
                        <th className="py-3 px-2">Patient Details</th>
                        <th className="py-3 px-2">Condition</th>
                        <th className="py-3 px-2">Schedule</th>
                        <th className="py-3 px-2">Status</th>
                        <th className="py-3 px-2 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant/20 font-worksans text-xs text-on-surface">
                      <AnimatePresence mode="popLayout">
                        {filteredAppointments.map((apt) => (
                          <motion.tr
                            key={apt.id}
                            layout
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="hover:bg-surface-container-lowest transition-colors"
                          >
                            <td className="py-4 px-2">
                              <p className="font-bold text-primary-container">{apt.patientName}</p>
                              <p className="text-[10px] text-on-surface-variant font-medium">
                                Mob: {apt.phone} | Age: {apt.age} | Gender: {apt.gender} | Weight: {apt.weight}
                              </p>
                              <p className="text-[10px] text-on-surface-variant font-medium">
                                City: {apt.city} {apt.email && `| Email: ${apt.email}`}
                              </p>
                              {apt.symptoms && (
                                <p className="text-[10px] italic text-on-surface-variant/80 mt-1 line-clamp-1 border-t border-outline-variant/10 pt-1" title={apt.symptoms}>
                                  &ldquo;{apt.symptoms}&rdquo;
                                </p>
                              )}
                            </td>
                            <td className="py-4 px-2 font-medium">{apt.specialization}</td>
                            <td className="py-4 px-2">
                              <p className="font-semibold">{apt.date}</p>
                              <p className="text-[10px] text-on-surface-variant">{apt.slot}</p>
                            </td>
                            <td className="py-4 px-2">
                              <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                apt.status === "confirmed" 
                                  ? "bg-secondary-container text-on-secondary-container" 
                                  : apt.status === "cancelled" 
                                  ? "bg-error-container text-on-error-container" 
                                  : "bg-surface-container-highest text-on-surface-variant"
                              }`}>
                                {apt.status}
                              </span>
                            </td>
                            <td className="py-4 px-2 text-right">
                              <div className="flex justify-end gap-1.5">
                                {apt.status !== "confirmed" && apt.status !== "cancelled" && (
                                  <>
                                    <button
                                      onClick={() => handleUpdateStatus(apt.id, "confirmed")}
                                      className="p-1.5 rounded-lg bg-secondary-container hover:bg-secondary text-on-secondary-container hover:text-white transition-colors cursor-pointer"
                                      title="Confirm Appointment"
                                    >
                                      <CheckCircle2 className="w-4 h-4" />
                                    </button>
                                    <button
                                      onClick={() => handleUpdateStatus(apt.id, "cancelled")}
                                      className="p-1.5 rounded-lg bg-error-container hover:bg-error text-on-error-container hover:text-white transition-colors cursor-pointer"
                                      title="Cancel Appointment"
                                    >
                                      <XCircle className="w-4 h-4" />
                                    </button>
                                  </>
                                )}
                                {apt.status !== "pending" && (
                                  <span className="text-[10px] text-on-surface-variant italic">Done</span>
                                )}
                              </div>
                            </td>
                          </motion.tr>
                        ))}
                      </AnimatePresence>
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>

          {/* Specialization Distribution CSS/SVG Graph (right 1 col) */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white border border-outline-variant/30 rounded-3xl p-6 md:p-8 shadow-sm space-y-6 h-full flex flex-col">
              
              <div>
                <h3 className="font-manrope text-lg font-bold text-primary flex items-center gap-1.5">
                  <TrendingUp className="w-5 h-5 text-secondary" />
                  Condition Metrics
                </h3>
                <p className="text-xs text-on-surface-variant">Visual distribution of consultation requirements.</p>
              </div>

              {/* Bar Chart Representation */}
              <div className="flex-grow flex flex-col justify-center space-y-4 border-t border-outline-variant/20 pt-6">
                {specStats.length === 0 ? (
                  <div className="text-center py-12 text-xs text-on-surface-variant italic">
                    Add bookings to generate chart analytics.
                  </div>
                ) : (
                  specStats.map((stat, index) => {
                    const percentage = (stat.value / maxSpecValue) * 100;
                    return (
                      <div key={index} className="space-y-1.5">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-on-surface">{stat.name}</span>
                          <span className="text-secondary">{stat.value} patient{stat.value > 1 ? "s" : ""}</span>
                        </div>
                        <div className="h-3 bg-surface-container rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            transition={{ duration: 0.8, delay: index * 0.05 }}
                            className="h-full bg-secondary-container border-r-4 border-secondary rounded-full"
                          />
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Legend Summary */}
              <div className="p-4 bg-surface rounded-2xl border border-outline-variant/20 text-xs text-on-surface-variant leading-relaxed">
                <strong>Analytical Insight:</strong> Clinicians can focus schedules around conditions demonstrating high concentration indicators.
              </div>

            </div>
          </div>

        </div>

      </main>
    </div>
  );
}

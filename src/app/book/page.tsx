"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { 
  ArrowLeft, 
  Info,
  CheckCircle,
  Phone,
  Calendar,
  Clock,
  AlertCircle,
  FileSpreadsheet
} from "lucide-react";

const SPECIALIZATIONS = [
  "Sciatica",
  "Thyroid",
  "Fibroid",
  "Asthma",
  "Migraine",
  "Obesity",
  "Joint Pain",
  "PCOS"
];

const DEFAULT_SLOTS = [
  "09:00 AM - 10:00 AM",
  "10:00 AM - 11:00 AM",
  "11:00 AM - 12:00 PM",
  "02:00 PM - 03:00 PM",
  "03:00 PM - 04:00 PM",
  "04:00 PM - 05:00 PM"
];

const TRANSLATIONS = {
  en: {
    navHome: "Home",
    navAbout: "About",
    navApt: "Appointment",
    navDownload: "Download",
    btnBack: "Back",
    
    title: "Book Your Appointment",
    subtitle: "Take the first step towards holistic wellness. Fill out the medical inquiry form below to schedule your consultation with our electrohomeopathy specialists.",
    
    sec1Title: "1. Patient Information",
    lblName: "Name",
    placeholderName: "Enter Name",
    lblAge: "Age",
    placeholderAge: "Enter Age",
    lblWeight: "Weight",
    placeholderWeight: "e.g. 68 kg",
    lblGender: "Gender",
    optGender: "Gender",
    optMale: "Male",
    optFemale: "Female",
    optOther: "Other",
    lblEmail: "Email (Optional)",
    placeholderEmail: "Enter Email",
    lblMobile: "Mobile No",
    placeholderMobile: "Enter 10-digit Mobile",
    lblCity: "City",
    placeholderCity: "Enter City",

    sec2Title: "2. Consultation Details & Appointment Schedule",
    lblSpecialization: "Select Specialization",
    optSpecialization: "Choose Condition",
    lblDate: "Select Date",
    lblSlot: "Select Available Timeslot",
    loadingSlots: "Querying available timeslots...",
    noSlots: "All timeslots for this condition on this date are fully booked. Please select another date.",
    lblIssues: "Health related Issues (Max limit 60 words)",
    placeholderIssues: "Optional (describe your symptoms here)",
    btnSubmit: "Submit Appointment Request",
    btnSubmitting: "Submitting Inquiry...",
    disclaimer: "All information provided is kept strictly confidential as per medical ethics.",

    successTitle: "Appointment Submitted!",
    successSync: "Syncing with Live Google Sheet...",
    successRedirect: "Automatic redirection to Google Sheets list in {countdown} seconds.",
    btnRedirect: "Redirect Now",
    btnHome: "Back to Home",

    sidebarTitle: "Why Choose Us?",
    sidebarFeature1: "100% Natural Treatment with no side effects.",
    sidebarFeature2: "Experienced practitioners in Holistic Medicine.",
    sidebarFeature3: "Personalized care for chronic ailments.",
    sidebarEmergency: "Emergency?",
    sidebarEmergencyDesc: "Speak directly with our duty doctor for urgent consultations.",
    sidebarCall: "Call Now",
    sidebarClinic: "Our Clinic",
    sidebarMotto: "Healing naturally, living fully."
  },
  hi: {
    navHome: "होम",
    navAbout: "हमारे बारे में",
    navApt: "अपॉइंटमेंट",
    navDownload: "डाउनलोड",
    btnBack: "पीछे जाएं",

    title: "अपना अपॉइंटमेंट बुक करें",
    subtitle: "समग्र कल्याण की दिशा में पहला कदम उठाएं। हमारे इलेक्ट्रोहोम्योपैथी विशेषज्ञों के साथ अपने परामर्श को निर्धारित करने के लिए नीचे दिए गए चिकित्सा पूछताछ फॉर्म को भरें।",

    sec1Title: "1. मरीज़ की जानकारी",
    lblName: "नाम",
    placeholderName: "नाम दर्ज करें",
    lblAge: "आयु",
    placeholderAge: "आयु दर्ज करें",
    lblWeight: "वज़न",
    placeholderWeight: "जैसे 68 किलो",
    lblGender: "लिंग",
    optGender: "लिंग",
    optMale: "पुरुष",
    optFemale: "महिला",
    optOther: "अन्य",
    lblEmail: "ईमेल (वैकल्पिक)",
    placeholderEmail: "ईमेल दर्ज करें",
    lblMobile: "मोबाइल नंबर",
    placeholderMobile: "10 अंकों का मोबाइल नंबर दर्ज करें",
    lblCity: "शहर",
    placeholderCity: "शहर दर्ज करें",

    sec2Title: "2. परामर्श विवरण और अपॉइंटमेंट समय",
    lblSpecialization: "रोग का चयन करें",
    optSpecialization: "बीमारी चुनें",
    lblDate: "तारीख चुनें",
    lblSlot: "उपलब्ध समय स्लॉट चुनें",
    loadingSlots: "उपलब्ध समय स्लॉट खोज रहे हैं...",
    noSlots: "इस तिथि पर इस बीमारी के लिए सभी समय स्लॉट पूरी तरह से बुक हैं। कृपया दूसरी तारीख चुनें।",
    lblIssues: "स्वास्थ्य संबंधी समस्याएं (अधिकतम सीमा 60 शब्द)",
    placeholderIssues: "वैकल्पिक (यहां अपनी स्वास्थ्य समस्याओं का विवरण लिखें)",
    btnSubmit: "अपॉइंटमेंट अनुरोध सबमिट करें",
    btnSubmitting: "अनुरोध सबमिट किया जा रहा है...",
    disclaimer: "प्रदान की गई सभी जानकारी चिकित्सा नैतिकता के अनुसार सख्त रूप से गोपनीय रखी जाती है।",

    successTitle: "अपॉइंटमेंट सबमिट हो गया!",
    successSync: "लाइव गूगल शीट के साथ सिंक किया जा रहा है...",
    successRedirect: "गूगल शीट सूची पर स्वचालित पुनर्निर्देशन {countdown} सेकंड में...",
    btnRedirect: "अभी जाएं",
    btnHome: "होम पर वापस जाएं",

    sidebarTitle: "हमें क्यों चुनें?",
    sidebarFeature1: "बिना किसी दुष्प्रभाव के 100% प्राकृतिक उपचार।",
    sidebarFeature2: "समग्र चिकित्सा में अनुभवी चिकित्सक।",
    sidebarFeature3: "पुरानी बीमारियों के लिए व्यक्तिगत देखभाल।",
    sidebarEmergency: "आपातकालीन स्थिति?",
    sidebarEmergencyDesc: "तत्काल परामर्श के लिए हमारे ड्यूटी डॉक्टर से सीधे बात करें।",
    sidebarCall: "अभी कॉल करें",
    sidebarClinic: "हमारा क्लिनिक",
    sidebarMotto: "प्राकृतिक रूप से स्वस्थ होना, पूर्ण रूप से जीना।"
  }
};

const SPECIALIZATION_LABELS = {
  en: {
    "Sciatica": "Sciatica",
    "Thyroid": "Thyroid",
    "Fibroid": "Fibroid",
    "Asthma": "Asthma",
    "Migraine": "Migraine",
    "Obesity": "Obesity",
    "Joint Pain": "Joint Pain",
    "PCOS": "PCOS"
  },
  hi: {
    "Sciatica": "साइटिका (Sciatica)",
    "Thyroid": "थायराइड (Thyroid)",
    "Fibroid": "फाइब्रॉएड (Fibroid)",
    "Asthma": "अस्थमा (Asthma)",
    "Migraine": "माइग्रेन (Migraine)",
    "Obesity": "मोटापा (Obesity)",
    "Joint Pain": "जोड़ों का दर्द (Joint Pain)",
    "PCOS": "पीसीओएस (PCOS)"
  }
};

function BookingPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    weight: "",
    gender: "",
    email: "",
    mobile: "",
    city: "",
    specialization: "",
    date: "",
    slot: "",
    issues: ""
  });

  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [wordCount, setWordCount] = useState(0);
  const [language, setLanguage] = useState<"en" | "hi">("en");

  // Sync language selection with localStorage
  useEffect(() => {
    const savedLang = localStorage.getItem("site-lang");
    if (savedLang === "en" || savedLang === "hi") {
      setLanguage(savedLang as "en" | "hi");
    }
  }, []);

  const changeLanguage = (lang: "en" | "hi") => {
    setLanguage(lang);
    localStorage.setItem("site-lang", lang);
  };

  const t = TRANSLATIONS[language];

  // Preselect specialization if query param exists
  useEffect(() => {
    const specQuery = searchParams.get("specialization");
    if (specQuery && SPECIALIZATIONS.includes(specQuery)) {
      setFormData((prev) => ({ ...prev, specialization: specQuery }));
    }
  }, [searchParams]);

  // Fetch slots when date or specialization changes
  useEffect(() => {
    if (formData.date && formData.specialization) {
      fetchAvailableSlots();
    } else {
      setAvailableSlots([]);
    }
  }, [formData.date, formData.specialization]);

  // Handle word counter on issues text area
  useEffect(() => {
    const words = formData.issues.trim().split(/\s+/).filter(w => w.length > 0);
    setWordCount(words.length);
  }, [formData.issues]);

  // Countdown timer for redirection on success
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isSuccess && countdown > 0) {
      timer = setTimeout(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (isSuccess && countdown === 0) {
      window.location.href = process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL || "https://script.google.com/macros/s/AKfycbwT5wpJOtuSy2mes-1R_B1sub-DDxzpOeByb98Da7GI9Q_pxSJwn6Yk-vkOTDR40IWj9g/exec";
    }
    return () => clearTimeout(timer);
  }, [isSuccess, countdown]);

  const fetchAvailableSlots = async () => {
    setLoadingSlots(true);
    setErrorMsg("");
    try {
      const res = await fetch(
        `/api/slots?date=${formData.date}&specialization=${encodeURIComponent(formData.specialization)}`
      );
      if (!res.ok) throw new Error("Could not fetch available slots");
      const data = await res.json();
      setAvailableSlots(data.slots || []);
    } catch (err: any) {
      setErrorMsg("Failed to query available slots. Try changing the date.");
    } finally {
      setLoadingSlots(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Word count validation
    if (wordCount > 60) {
      setErrorMsg(language === "en" ? "Health related issues description cannot exceed 60 words." : "स्वास्थ्य संबंधी समस्याओं का विवरण 60 शब्दों से अधिक नहीं हो सकता।");
      return;
    }

    if (!formData.name || !formData.age || !formData.weight || !formData.gender || !formData.mobile || !formData.city || !formData.specialization || !formData.date || !formData.slot) {
      setErrorMsg(language === "en" ? "Please fill out all required fields marked with *." : "कृपया तारांकित (*) वाले सभी आवश्यक फ़ील्ड भरें।");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientName: formData.name,
          phone: formData.mobile,
          age: formData.age,
          weight: formData.weight,
          gender: formData.gender,
          email: formData.email,
          city: formData.city,
          specialization: formData.specialization,
          date: formData.date,
          slot: formData.slot,
          symptoms: formData.issues
        })
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || (language === "en" ? "Failed to submit booking inquiry." : "बुकिंग अनुरोध सबमिट करने में विफल।"));
      }

      // Success confetti trigger
      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.6 }
      });
      setIsSuccess(true);
    } catch (err: any) {
      setErrorMsg(err.message || (language === "en" ? "An unexpected error occurred during submission." : "सबमिशन के दौरान एक अप्रत्याशित त्रुटि हुई।"));
    } finally {
      setSubmitting(false);
    }
  };

  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col pt-20 text-on-surface">
      
      {/* Top Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 h-20 bg-surface/90 backdrop-blur-md border-b border-outline-variant/30 flex justify-between items-center px-6 md:px-16 max-w-7xl mx-auto rounded-b-2xl shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 flex items-center justify-center bg-primary text-on-primary rounded-xl">
            <span className="material-symbols-outlined text-on-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
              spa
            </span>
          </div>
          <span className="font-manrope text-lg font-bold text-primary tracking-tight leading-tight">
            {language === "en" ? "Arogya Electrohomeopathic" : "आरोग्य इलेक्ट्रोहोम्योपैथिक"}
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="font-worksans text-sm text-on-surface-variant hover:text-secondary transition-colors">
            {t.navHome}
          </Link>
          <Link href="/#about" className="font-worksans text-sm text-on-surface-variant hover:text-secondary transition-colors">
            {t.navAbout}
          </Link>
          <Link href="/book" className="font-worksans text-sm font-semibold text-secondary border-b-2 border-secondary pb-1">
            {t.navApt}
          </Link>
          <Link href="/downloads" className="font-worksans text-sm text-on-surface-variant hover:text-secondary transition-colors">
            {t.navDownload}
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          {/* Language Switcher Toggle */}
          <div className="flex items-center gap-1 border border-outline-variant/40 bg-surface-container-low p-1 rounded-xl shadow-inner">
            <button
              onClick={() => changeLanguage("en")}
              className={`px-2 py-1 rounded-lg text-[10px] font-extrabold tracking-wider transition-all cursor-pointer ${
                language === "en"
                  ? "bg-secondary text-white shadow-sm"
                  : "text-on-surface-variant hover:bg-surface-container"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => changeLanguage("hi")}
              className={`px-2 py-1 rounded-lg text-[10px] font-extrabold tracking-wider transition-all cursor-pointer ${
                language === "hi"
                  ? "bg-secondary text-white shadow-sm"
                  : "text-on-surface-variant hover:bg-surface-container"
              }`}
            >
              हिंदी
            </button>
          </div>

          <Link href="/" className="bg-primary text-on-primary font-worksans text-sm py-2 px-6 rounded-full hover:bg-primary-container transition-all active:scale-95 shadow-md">
            {t.btnBack}
          </Link>
        </div>
      </header>

      {/* Hero / Header Section */}
      <section className="py-12 bg-surface-container-low px-6 md:px-16">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-manrope text-3xl md:text-4xl font-bold text-primary mb-2">{t.title}</h1>
          <p className="font-worksans text-sm md:text-base text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>
      </section>

      {/* Form & Sidebar Grid */}
      <section className="py-16 px-6 md:px-16 max-w-7xl mx-auto w-full flex-grow">
        <div className="flex flex-col lg:flex-row gap-gutter w-full">
          
          {/* Form Container */}
          <div className="flex-grow bg-white border border-outline-variant/35 rounded-2xl p-6 md:p-10 shadow-sm relative overflow-hidden">
            {/* Brand accent line */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-secondary"></div>

            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.div
                  key="booking-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <form onSubmit={handleSubmit} className="space-y-8">
                    
                    {/* Patient Information Sub-Form */}
                    <div className="space-y-4">
                      <h3 className="font-manrope text-lg font-semibold text-primary border-b border-outline-variant/20 pb-2">
                        {t.sec1Title}
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Name */}
                        <div className="flex flex-col gap-2">
                          <label className="font-worksans text-xs font-semibold text-on-surface flex items-center gap-1" htmlFor="name">
                            {t.lblName} <span className="text-error font-bold">*</span>
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            placeholder={t.placeholderName}
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full h-12 px-4 rounded border border-outline-variant bg-surface text-on-surface font-worksans text-sm outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                          />
                        </div>

                        {/* Age */}
                        <div className="flex flex-col gap-2">
                          <label className="font-worksans text-xs font-semibold text-on-surface flex items-center gap-1" htmlFor="age">
                            {t.lblAge} <span className="text-error font-bold">*</span>
                          </label>
                          <input
                            type="number"
                            id="age"
                            name="age"
                            required
                            placeholder={t.placeholderAge}
                            value={formData.age}
                            onChange={handleInputChange}
                            className="w-full h-12 px-4 rounded border border-outline-variant bg-surface text-on-surface font-worksans text-sm outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                          />
                        </div>

                        {/* Weight */}
                        <div className="flex flex-col gap-2">
                          <label className="font-worksans text-xs font-semibold text-on-surface flex items-center gap-1" htmlFor="weight">
                            {t.lblWeight} <span className="text-error font-bold">*</span>
                          </label>
                          <input
                            type="text"
                            id="weight"
                            name="weight"
                            required
                            placeholder={t.placeholderWeight}
                            value={formData.weight}
                            onChange={handleInputChange}
                            className="w-full h-12 px-4 rounded border border-outline-variant bg-surface text-on-surface font-worksans text-sm outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                          />
                        </div>

                        {/* Gender */}
                        <div className="flex flex-col gap-2">
                          <label className="font-worksans text-xs font-semibold text-on-surface flex items-center gap-1" htmlFor="gender">
                            {t.lblGender} <span className="text-error font-bold">*</span>
                          </label>
                          <select
                            id="gender"
                            name="gender"
                            required
                            value={formData.gender}
                            onChange={handleInputChange}
                            className="w-full h-12 px-4 rounded border border-outline-variant bg-surface text-on-surface font-worksans text-sm outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                          >
                            <option value="" disabled>{t.optGender}</option>
                            <option value="male">{t.optMale}</option>
                            <option value="female">{t.optFemale}</option>
                            <option value="other">{t.optOther}</option>
                          </select>
                        </div>

                        {/* Email */}
                        <div className="flex flex-col gap-2">
                          <label className="font-worksans text-xs font-semibold text-on-surface" htmlFor="email">
                            {t.lblEmail}
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder={t.placeholderEmail}
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full h-12 px-4 rounded border border-outline-variant bg-surface text-on-surface font-worksans text-sm outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                          />
                        </div>

                        {/* Mobile */}
                        <div className="flex flex-col gap-2">
                          <label className="font-worksans text-xs font-semibold text-on-surface flex items-center gap-1" htmlFor="mobile">
                            {t.lblMobile} <span className="text-error font-bold">*</span>
                          </label>
                          <input
                            type="tel"
                            id="mobile"
                            name="mobile"
                            required
                            placeholder={t.placeholderMobile}
                            value={formData.mobile}
                            onChange={handleInputChange}
                            className="w-full h-12 px-4 rounded border border-outline-variant bg-surface text-on-surface font-worksans text-sm outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                          />
                        </div>

                        {/* City */}
                        <div className="flex flex-col gap-2 md:col-span-2">
                          <label className="font-worksans text-xs font-semibold text-on-surface flex items-center gap-1" htmlFor="city">
                            {t.lblCity} <span className="text-error font-bold">*</span>
                          </label>
                          <input
                            type="text"
                            id="city"
                            name="city"
                            required
                            placeholder={t.placeholderCity}
                            value={formData.city}
                            onChange={handleInputChange}
                            className="w-full h-12 px-4 rounded border border-outline-variant bg-surface text-on-surface font-worksans text-sm outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Booking Schedule & Symptoms Sub-Form */}
                    <div className="space-y-4 pt-4">
                      <h3 className="font-manrope text-lg font-semibold text-primary border-b border-outline-variant/20 pb-2">
                        {t.sec2Title}
                      </h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        
                        {/* Specialization Selection */}
                        <div className="flex flex-col gap-2">
                          <label className="font-worksans text-xs font-semibold text-on-surface flex items-center gap-1" htmlFor="specialization">
                            {t.lblSpecialization} <span className="text-error font-bold">*</span>
                          </label>
                          <select
                            id="specialization"
                            name="specialization"
                            required
                            value={formData.specialization}
                            onChange={handleInputChange}
                            className="w-full h-12 px-4 rounded border border-outline-variant bg-surface text-on-surface font-worksans text-sm outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                          >
                            <option value="" disabled>{t.optSpecialization}</option>
                            {SPECIALIZATIONS.map(spec => (
                              <option key={spec} value={spec}>
                                {SPECIALIZATION_LABELS[language][spec as keyof typeof SPECIALIZATION_LABELS["en"]]}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Date Picker */}
                        <div className="flex flex-col gap-2">
                          <label className="font-worksans text-xs font-semibold text-on-surface flex items-center gap-1" htmlFor="date">
                            {t.lblDate} <span className="text-error font-bold">*</span>
                          </label>
                          <input
                            type="date"
                            id="date"
                            name="date"
                            required
                            min={getMinDate()}
                            value={formData.date}
                            onChange={handleInputChange}
                            className="w-full h-12 px-4 rounded border border-outline-variant bg-surface text-on-surface font-worksans text-sm outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                          />
                        </div>

                        {/* Timeslots */}
                        {formData.date && formData.specialization && (
                          <div className="flex flex-col gap-2 md:col-span-2">
                            <label className="font-worksans text-xs font-semibold text-on-surface flex items-center gap-1">
                              {t.lblSlot} <span className="text-error font-bold">*</span>
                            </label>
                            {loadingSlots ? (
                              <div className="text-xs text-on-surface-variant animate-pulse py-2">
                                {t.loadingSlots}
                              </div>
                            ) : availableSlots.length === 0 ? (
                              <div className="text-xs text-error font-semibold bg-error-container/10 p-3 rounded-lg border border-error/10">
                                {t.noSlots}
                              </div>
                            ) : (
                              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
                                {availableSlots.map(slot => (
                                  <button
                                    key={slot}
                                    type="button"
                                    onClick={() => setFormData(prev => ({ ...prev, slot }))}
                                    className={`py-3 px-4 rounded-xl border text-center text-xs font-semibold transition-all cursor-pointer ${
                                      formData.slot === slot
                                        ? "bg-secondary text-white border-secondary shadow-md shadow-secondary/20 scale-[1.02]"
                                        : "bg-surface-container-low border-outline-variant/30 text-on-surface hover:bg-surface-container"
                                    }`}
                                  >
                                    {slot}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Issues / Symptoms Textarea */}
                        <div className="flex flex-col gap-2 md:col-span-2">
                          <div className="flex justify-between items-end">
                            <label className="font-worksans text-xs font-semibold text-on-surface" htmlFor="issues">
                              {t.lblIssues}
                            </label>
                            <span className={`text-[10px] font-semibold ${wordCount > 60 ? "text-error" : "text-on-surface-variant"}`}>
                              {wordCount}/60 words
                            </span>
                          </div>
                          <textarea
                            id="issues"
                            name="issues"
                            rows={4}
                            placeholder={t.placeholderIssues}
                            value={formData.issues}
                            onChange={handleInputChange}
                            className="w-full p-4 rounded border border-outline-variant bg-surface text-on-surface font-worksans text-sm outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all resize-none"
                          />
                        </div>
                      </div>
                    </div>

                    {errorMsg && (
                      <div className="p-4 bg-error-container/20 border border-error/20 text-error rounded-xl flex items-center gap-2 text-sm font-worksans">
                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    {/* Submit Section */}
                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full bg-[#007BFF] hover:bg-[#0056b3] text-white font-worksans font-bold text-sm h-14 rounded shadow-md hover:shadow-lg transition-all active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        {submitting ? t.btnSubmitting : t.btnSubmit}
                      </button>
                      <p className="mt-4 text-center text-xs text-on-surface-variant leading-relaxed">
                        {t.disclaimer}
                      </p>
                    </div>

                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="booking-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10 space-y-8"
                >
                  <div className="flex justify-center">
                    <div className="w-20 h-20 rounded-full bg-secondary-container/50 flex items-center justify-center text-secondary border border-secondary/20 shadow-inner">
                      <CheckCircle className="w-12 h-12 animate-pulse" />
                    </div>
                  </div>

                  <div className="space-y-3 font-manrope">
                    <h2 className="font-manrope text-2xl md:text-3xl font-bold text-primary">{t.successTitle}</h2>
                    <p className="font-worksans text-sm text-on-surface-variant max-w-md mx-auto leading-relaxed">
                      {language === "en" ? (
                        <>Thank you, <strong className="text-on-surface">{formData.name}</strong>. Your consultation inquiry has been recorded for <strong className="text-on-surface">{formData.date}</strong> at <strong className="text-on-surface">{formData.slot}</strong>.</>
                      ) : (
                        <>धन्यवाद, <strong className="text-on-surface">{formData.name}</strong>। आपका परामर्श अनुरोध <strong className="text-on-surface">{formData.date}</strong> को <strong className="text-on-surface">{formData.slot}</strong> पर दर्ज कर लिया गया है।</>
                      )}
                    </p>
                  </div>

                  <div className="p-6 bg-surface-container-low border border-outline-variant/30 rounded-2xl max-w-md mx-auto space-y-4 shadow-sm font-worksans">
                    <div className="flex items-center justify-center gap-2 text-secondary font-semibold text-sm">
                      <FileSpreadsheet className="w-5 h-5 text-secondary animate-bounce" />
                      <span>{t.successSync}</span>
                    </div>
                    
                    <p className="text-xs text-on-surface-variant">
                      {language === "en" ? (
                        <>Automatic redirection to Google Sheets list in <strong className="text-primary text-base font-bold">{countdown}</strong> seconds.</>
                      ) : (
                        <>गूगल शीट सूची पर स्वचालित पुनर्निर्देशन <strong className="text-primary text-base font-bold">{countdown}</strong> सेकंड में...</>
                      )}
                    </p>

                    <div className="flex gap-4 pt-2">
                      <a
                        href={process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL || "https://script.google.com/macros/s/AKfycbwT5wpJOtuSy2mes-1R_B1sub-DDxzpOeByb98Da7GI9Q_pxSJwn6Yk-vkOTDR40IWj9g/exec"}
                        className="flex-1 py-3 bg-secondary text-white font-semibold text-xs rounded-xl hover:bg-secondary-container hover:text-on-secondary-container transition-colors shadow-sm text-center"
                      >
                        {t.btnRedirect}
                      </a>
                      <Link
                        href="/"
                        className="flex-1 py-3 border border-outline-variant/60 font-semibold text-xs rounded-xl hover:bg-surface-container transition-colors text-center"
                      >
                        {t.btnHome}
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar Info Panels */}
          <div className="lg:w-80 flex flex-col gap-6 flex-shrink-0 font-worksans">
            
            {/* Why Choose Us */}
            <div className="bg-surface-container-low border border-outline-variant/30 rounded-xl p-6 flex flex-col gap-4">
              <h3 className="font-manrope text-base font-bold text-primary flex items-center gap-2">
                <Info className="w-5 h-5 text-secondary" /> {t.sidebarTitle}
              </h3>
              <ul className="space-y-4 font-worksans text-xs text-on-surface">
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                  <p>{t.sidebarFeature1}</p>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                  <p>{t.sidebarFeature2}</p>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                  <p>{t.sidebarFeature3}</p>
                </li>
              </ul>
            </div>

            {/* Emergency Call Card */}
            <div className="bg-primary text-on-primary rounded-xl p-6 relative overflow-hidden group cursor-pointer shadow-lg font-manrope">
              <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-500 text-white">
                <span className="material-symbols-outlined text-[100px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  medical_services
                </span>
              </div>
              <h3 className="font-manrope text-lg font-bold mb-2 relative z-10">{t.sidebarEmergency}</h3>
              <p className="font-worksans text-xs mb-4 opacity-90 relative z-10 leading-relaxed">
                {t.sidebarEmergencyDesc}
              </p>
              <a 
                className="inline-flex items-center gap-2 bg-white text-primary px-4 py-2 rounded-full font-worksans text-xs font-semibold relative z-10 hover:bg-secondary-container hover:text-on-secondary-container transition-colors" 
                href="tel:+918318520061"
              >
                <Phone className="w-3.5 h-3.5" /> {t.sidebarCall}
              </a>
            </div>

            {/* Clinic Card Picture */}
            <div className="rounded-xl overflow-hidden border border-outline-variant/30 bg-white font-worksans">
              <div 
                className="h-44 bg-cover bg-center" 
                style={{ 
                  backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDa2Bfn__fLcEaiGq4SCfQhO9_PMhNliq2guC0U_IcPUN8kj31nMeVYCjY210X_JuIy52eZ1Cob0gZZ-MVB0tI3zLXBxaMMScDhd11zaHX0oDUU72ltdlBbXjwkl63ugo4gqzRvZmDBe2uouvMvO0YsZEFGnmxeteGfwviTyCIuxhTxrNucTg7NHRpO44i0VbQ8bMc7mnSsbE20_OjkZSW38BxSJiStKcc1CRzCBmElQvgUf3jk188o8xAkgi9zKcjV2GF7X29Q2HI')` 
                }}
              ></div>
              <div className="p-4">
                <p className="text-[10px] uppercase font-bold tracking-wider text-outline mb-1 font-worksans">{t.sidebarClinic}</p>
                <p className="font-worksans text-sm font-semibold text-primary">{t.sidebarMotto}</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Trust & Subscription Banner */}
      <section className="py-12 bg-primary-container text-on-primary-container px-6 md:px-16 rounded-t-2xl font-manrope">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-1 text-center md:text-left">
            <h2 className="font-manrope text-xl font-bold text-primary-fixed">
              {language === "en" ? "Trusted by 5000+ Patients" : "5000+ मरीजों द्वारा विश्वसनीय"}
            </h2>
            <p className="font-worksans text-xs text-on-primary-container/80">
              {language === "en" ? "Join our wellness community for monthly organic health tips." : "मासिक जैविक स्वास्थ्य युक्तियों के लिए हमारे कल्याण समुदाय में शामिल हों।"}
            </p>
          </div>
          <div className="flex w-full md:w-auto gap-2 font-worksans">
            <input 
              type="email" 
              placeholder={language === "en" ? "Your Email" : "आपका ईमेल"} 
              className="flex-1 md:w-64 h-12 rounded border-none bg-white text-on-surface px-4 focus:ring-2 focus:ring-secondary text-sm outline-none" 
            />
            <button className="bg-secondary text-white px-6 h-12 rounded font-worksans text-sm font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors shadow-sm">
              {language === "en" ? "Subscribe" : "सदस्यता लें"}
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-16 px-6 md:px-16 grid grid-cols-1 md:grid-cols-4 gap-gutter bg-surface-container-high text-on-surface font-worksans">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 flex items-center justify-center bg-primary text-on-primary rounded-lg">
              <span className="material-symbols-outlined text-on-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                spa
              </span>
            </div>
            <span className="font-manrope text-base font-bold text-primary">Arogya Center</span>
          </div>
          <p className="font-worksans text-xs text-on-surface-variant opacity-80 leading-relaxed">
            {language === "en" 
              ? "Leading providers of Electrohomeopathic medical services, committed to your natural health journey."
              : "इलेक्ट्रोहोम्योपैथिक चिकित्सा सेवाओं के अग्रणी प्रदाता, आपकी प्राकृतिक स्वास्थ्य यात्रा के लिए प्रतिबद्ध हैं।"}
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="font-manrope text-xs font-bold text-primary uppercase tracking-widest">
            {language === "en" ? "Medical Services" : "चिकित्सा सेवाएं"}
          </h4>
          <nav className="flex flex-col gap-2 font-worksans text-xs text-on-surface-variant">
            <Link href="/" className="hover:text-primary transition-colors">{language === "en" ? "Chronic Pain" : "क्रोनिक दर्द"}</Link>
            <Link href="/" className="hover:text-primary transition-colors">{language === "en" ? "Digestive Disorders" : "पाचन संबंधी विकार"}</Link>
            <Link href="/" className="hover:text-primary transition-colors">{language === "en" ? "Skin Treatments" : "त्वचा का उपचार"}</Link>
            <Link href="/" className="hover:text-primary transition-colors">{language === "en" ? "Immunity Boost" : "इम्यूनिटी बूस्ट"}</Link>
          </nav>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="font-manrope text-xs font-bold text-primary uppercase tracking-widest">
            {language === "en" ? "Resources" : "संसाधन"}
          </h4>
          <nav className="flex flex-col gap-2 font-worksans text-xs text-on-surface-variant">
            <Link href="/" className="hover:text-primary transition-colors">{language === "en" ? "Privacy Policy" : "गोपनीयता नीति"}</Link>
            <Link href="/" className="hover:text-primary transition-colors">{language === "en" ? "Terms of Service" : "सेवा की शर्तें"}</Link>
            <Link href="/admin" className="hover:text-primary transition-colors text-secondary font-semibold">Admin Panel</Link>
            <a href={process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL || "https://script.google.com/macros/s/AKfycbwT5wpJOtuSy2mes-1R_B1sub-DDxzpOeByb98Da7GI9Q_pxSJwn6Yk-vkOTDR40IWj9g/exec"} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors text-secondary font-semibold">
              {language === "en" ? "Live Sheet Link" : "लाइव शीट लिंक"}
            </a>
          </nav>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="font-manrope text-xs font-bold text-primary uppercase tracking-widest">
            {language === "en" ? "Locate Us" : "पता"}
          </h4>
          <div className="flex flex-col gap-2 font-worksans text-xs text-on-surface-variant">
            <p className="flex items-center gap-2">{language === "en" ? "Main Street, Medical Plaza" : "मुख्य मार्ग, मेडिकल प्लाजा"}</p>
            <p className="flex items-center gap-2">care@arogyaehc.com</p>
            <p className="flex items-center gap-2">+91 8318520061</p>
          </div>
        </div>
        <div className="md:col-span-4 border-t border-outline-variant/30 pt-8 text-center text-xs text-on-surface-variant opacity-75 font-worksans">
          <p>© {new Date().getFullYear()} {language === "en" ? "Arogya Electrohomeopathic Center. All rights reserved." : "आरोग्य इलेक्ट्रोहोम्योपैथिक केंद्र। सर्वाधिकार सुरक्षित।"}</p>
        </div>
      </footer>

      {/* Floating WhatsApp Action Button */}
      <a 
        className="fixed bottom-8 right-8 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform active:scale-90 z-[60] group cursor-pointer" 
        href="https://wa.me/918318520061" 
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg fill="currentColor" className="w-6 h-6" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
          <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.562 6.562 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"></path>
        </svg>
      </a>
      
    </div>
  );
}

export default function BookingPortal() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="text-center font-worksans text-sm text-on-surface-variant animate-pulse">
          Loading booking form resources...
        </div>
      </div>
    }>
      <BookingPageContent />
    </Suspense>
  );
}

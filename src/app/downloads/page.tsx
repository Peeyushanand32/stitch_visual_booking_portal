"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  FileText, 
  FileDown, 
  ArrowLeft,
  Calendar,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Users
} from "lucide-react";

// Bilingual translations dictionary
const TRANSLATIONS = {
  en: {
    navHome: "Home",
    navAbout: "About Doctor",
    navSpecs: "Specializations",
    navWhyUs: "Why Us",
    navApt: "Book Appointment",
    navDownload: "Download",
    btnBook: "Book Appointment",
    btnBack: "Back to Home",
    brandTitle: "Arogya Electrohomeopathic",
    brandSubtitle: "Center for Natural Healing",

    dlBadge: "Patient Materials",
    dlHeading: "Resource Center & PDF Downloads",
    dlSub: "Access vital clinical forms, wellness guides, and dosage instructions designed to support your treatment journey.",
    dlBtnDownload: "Download PDF",

    dlCardTitle1: "Arogya Clinic Brochure",
    dlCardDesc1: "A comprehensive guide to our clinic's history, spagyric treatment philosophies, and consultation timings.",
    dlCardTitle2: "Patient Intake Form",
    dlCardDesc2: "Printable offline registration and medical history form. Fill this out ahead to save time on your clinic visit.",
    dlCardTitle3: "Diet & Wellness Guidelines",
    dlCardDesc3: "Recommended diet modifications and lifestyle practices to complement your organic botanical remedies.",
    dlCardTitle4: "Remedy Dosage Instructions",
    dlCardDesc4: "Important usage instructions on how to consume, store, and maximize the efficacy of electrohomeopathic solutions.",

    footBio: "Your trusted medical sanctuary offering organic plant extracts and advanced electrohomeopathic solutions for a cleaner, healthier future.",
    footQuickNav: "Quick Navigation",
    footPatientRes: "Patient Resources",
    footLiveSheet: "Live Appointment Spreadsheet",
    footFaqs: "FAQs",
    footPrivacy: "Privacy Policy",
    footTerms: "Terms of Service",
    footContact: "Contact Details",
    footAddress: "Jhansi, Uttar Pradesh, India",
    footSupport: "support@arogyaherbal.com",
    footRights: "Arogya Electrohomeopathic Center. All rights reserved."
  },
  hi: {
    navHome: "होम",
    navAbout: "डॉक्टर के बारे में",
    navSpecs: "विशेषज्ञताएं",
    navWhyUs: "हम क्यों",
    navApt: "अपॉइंटमेंट",
    navDownload: "डाउनलोड",
    btnBook: "अपॉइंटमेंट बुक करें",
    btnBack: "मुख्य पृष्ठ पर जाएं",
    brandTitle: "आरोग्य इलेक्ट्रोहोम्योपैथिक",
    brandSubtitle: "प्राकृतिक चिकित्सा केंद्र",

    dlBadge: "मरीज़ सामग्री",
    dlHeading: "संसाधन केंद्र और पीडीएफ डाउनलोड",
    dlSub: "आपकी उपचार यात्रा में सहायता के लिए डिज़ाइन किए गए महत्वपूर्ण नैदानिक फॉर्म, कल्याण गाइड और खुराक निर्देश प्राप्त करें।",
    dlBtnDownload: "पीडीएफ डाउनलोड करें",

    dlCardTitle1: "आरोग्य क्लिनिक ब्रोशर",
    dlCardDesc1: "हमारे क्लिनिक के इतिहास, स्पैजिरिक उपचार सिद्धांतों और परामर्श समय के बारे में एक व्यापक मार्गदर्शिका।",
    dlCardTitle2: "मरीज पंजीकरण फॉर्म",
    dlCardDesc2: "मुद्रण योग्य ऑफ़लाइन पंजीकरण और चिकित्सा इतिहास फॉर्म। क्लिनिक आने से पहले इसे भरकर समय बचाएं।",
    dlCardTitle3: "आहार और कल्याण दिशानिर्देश",
    dlCardDesc3: "आपके जैविक वानस्पतिक उपचारों के पूरक के लिए अनुशंसित आहार संशोधनों और जीवन शैली प्रथाओं।",
    dlCardTitle4: "उपचार खुराक निर्देश",
    dlCardDesc4: "इलेक्ट्रोहोम्योपैथिक समाधानों का उपभोग, भंडारण और प्रभावकारिता बढ़ाने के बारे में महत्वपूर्ण उपयोग निर्देश।",

    footBio: "आपका विश्वसनीय चिकित्सा अभयारण्य जो एक स्वच्छ, स्वस्थ भविष्य के लिए जैविक पौधों के अर्क और उन्नत इलेक्ट्रोहोम्योपैथिक समाधान पेश करता है।",
    footQuickNav: "त्वरित नेविगेशन",
    footPatientRes: "रोगी संसाधन",
    footLiveSheet: "लाइव अपॉइंटमेंट स्प्रेडशीट",
    footFaqs: "अक्सर पूछे जाने वाले प्रश्न",
    footPrivacy: "गोपनीयता नीति",
    footTerms: "सेवा की शर्तें",
    footContact: "संपर्क विवरण",
    footAddress: "झांसी, उत्तर प्रदेश, भारत",
    footSupport: "support@arogyaherbal.com",
    footRights: "आरोग्य इलेक्ट्रोहोम्योपैथिक केंद्र। सर्वाधिकार सुरक्षित।"
  }
};

export default function DownloadsPage() {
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
            {t.brandTitle}
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="font-worksans text-sm text-on-surface-variant hover:text-secondary transition-colors">
            {t.navHome}
          </Link>
          <Link href="/#about" className="font-worksans text-sm text-on-surface-variant hover:text-secondary transition-colors">
            {t.navAbout}
          </Link>
          <Link href="/book" className="font-worksans text-sm text-on-surface-variant hover:text-secondary transition-colors">
            {t.navApt}
          </Link>
          <Link href="/downloads" className="font-worksans text-sm font-semibold text-secondary border-b-2 border-secondary pb-1">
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

          <Link href="/" className="bg-primary text-on-primary font-worksans text-sm py-2 px-6 rounded-full hover:bg-primary-container transition-all active:scale-95 shadow-md flex items-center gap-1.5">
            <ArrowLeft className="w-4 h-4" />
            <span>{t.btnBack}</span>
          </Link>
        </div>
      </header>

      {/* Main Downloads Section */}
      <main className="flex-grow py-16">
        <section className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="text-center mb-16 space-y-3">
            <span className="text-secondary font-bold uppercase tracking-widest text-xs">
              {t.dlBadge}
            </span>
            <h1 className="font-manrope text-3xl md:text-5xl font-bold text-primary leading-tight">
              {t.dlHeading}
            </h1>
            <p className="text-on-surface-variant max-w-xl mx-auto text-sm leading-relaxed">
              {t.dlSub}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: t.dlCardTitle1,
                desc: t.dlCardDesc1,
                file: "/downloads/arogya_clinic_brochure.pdf"
              },
              {
                title: t.dlCardTitle2,
                desc: t.dlCardDesc2,
                file: "/downloads/patient_intake_form.pdf"
              },
              {
                title: t.dlCardTitle3,
                desc: t.dlCardDesc3,
                file: "/downloads/diet_wellness_guide.pdf"
              },
              {
                title: t.dlCardTitle4,
                desc: t.dlCardDesc4,
                file: "/downloads/remedy_dosage_guidelines.pdf"
              }
            ].map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-white rounded-2xl border border-outline-variant/30 p-6 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-t-4 border-t-secondary shadow-sm"
              >
                <div>
                  <div className="w-12 h-12 bg-secondary-container/30 rounded-full flex items-center justify-center text-secondary mb-5">
                    <FileText className="w-6 h-6" />
                  </div>
                  <h3 className="font-manrope text-base font-bold text-on-surface mb-2 leading-snug">
                    {card.title}
                  </h3>
                  <p className="font-worksans text-xs text-on-surface-variant leading-relaxed mb-6">
                    {card.desc}
                  </p>
                </div>
                <a
                  href={card.file}
                  download
                  className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-container text-white px-4 py-2.5 rounded-xl font-worksans text-xs font-semibold shadow-md active:scale-95 transition-all mt-auto cursor-pointer"
                >
                  <FileDown className="w-4 h-4" />
                  <span>{t.dlBtnDownload}</span>
                </a>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer Section */}
      <footer className="bg-primary text-white pt-20 pb-10 rounded-t-3xl">
        <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-lg font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>
                  medical_services
                </span>
              </div>
              <span className="font-manrope text-xl font-bold tracking-tight">AROGYA</span>
            </div>
            <p className="text-on-primary-container/80 text-sm leading-relaxed">
              {t.footBio}
            </p>
          </div>

          <div>
            <h4 className="font-manrope text-base font-bold mb-6 border-b border-white/10 pb-2">{t.footQuickNav}</h4>
            <ul className="space-y-3 text-sm text-white/80 font-worksans">
              <li><Link href="/#about" className="hover:text-secondary-fixed transition-colors">{t.navAbout}</Link></li>
              <li><Link href="/#specializations" className="hover:text-secondary-fixed transition-colors">{t.navSpecs}</Link></li>
              <li><Link href="/book" className="hover:text-secondary-fixed transition-colors">{t.btnBook}</Link></li>
              <li><Link href="/admin" className="hover:text-secondary-fixed transition-colors">Admin Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-manrope text-base font-bold mb-6 border-b border-white/10 pb-2">{t.footPatientRes}</h4>
            <ul className="space-y-3 text-sm text-white/80 font-worksans">
              <li>
                <a 
                  href={process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL || "https://script.google.com/macros/s/AKfycbwT5wpJOtuSy2mes-1R_B1sub-DDxzpOeByb98Da7GI9Q_pxSJwn6Yk-vkOTDR40IWj9g/exec"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary-fixed transition-colors text-secondary-fixed font-semibold"
                >
                  {t.footLiveSheet}
                </a>
              </li>
              <li><a href="#" className="hover:text-secondary-fixed transition-colors">{t.footFaqs}</a></li>
              <li><a href="#" className="hover:text-secondary-fixed transition-colors">{t.footPrivacy}</a></li>
              <li><a href="#" className="hover:text-secondary-fixed transition-colors">{t.footTerms}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-manrope text-base font-bold mb-6 border-b border-white/10 pb-2">{t.footContact}</h4>
            <ul className="space-y-4 text-sm text-white/85 font-worksans">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary-fixed flex-shrink-0" />
                <span>{t.footAddress}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-secondary-fixed flex-shrink-0" />
                <span>+91 8318520061</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-secondary-fixed flex-shrink-0" />
                <span>{t.footSupport}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-xs text-white/60">
          <p>&copy; {new Date().getFullYear()} {t.footRights}</p>
        </div>
      </footer>
    </div>
  );
}

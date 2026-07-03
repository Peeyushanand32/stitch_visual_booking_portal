"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Heart, 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  Users, 
  Activity, 
  CheckCircle, 
  Calendar, 
  MapPin, 
  Phone, 
  Mail, 
  ArrowRight,
  ShieldCheck,
  Headphones,
  Settings,
  FileText,
  FileDown
} from "lucide-react";

// Bilingual translations dictionary
const TRANSLATIONS = {
  en: {
    navHome: "Home",
    navAbout: "About Doctor",
    navSpecs: "Specializations",
    navWhyUs: "Why Us",
    navDownload: "Download",
    btnBook: "Book Appointment",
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
    brandTitle: "Arogya Electrohomeopathic",
    brandSubtitle: "Center for Natural Healing",
    
    // Doctor Section
    docHeaderBadge: "Pioneering Natural Healthcare",
    docHeading: "Pioneering Electrohomeopathic Excellence",
    docBio1: "Our senior electrohomeopathic physician is a dedicated practitioner who brings over 15 years of clinical expertise in natural healing. With a deep understanding of spagyric medicine and botanical sciences, our doctor has successfully treated more than 2,000 patients suffering from chronic and complex health conditions, offering personalized and side-effect-free recovery pathways.",
    docBio2: "By combining traditional healing wisdom with modern clinical diagnostics, our specialist ensures that each patient receives a highly tailored treatment plan. Our belief in ethical practice, transparent care, and organic botanical therapeutics guides our mission to restore complete wellness naturally and holistically.",
    docExp: "15+ Years Clinical Experience",
    docBadge1: "Certified Expert",
    docBadge2: "2,000+ Happy Patients",

    // Specializations Section
    specBadge: "Natural Treatment Specialties",
    specHeading: "Our Clinical Specializations",
    specSub: "Comprehensive treatments for chronic and complex medical conditions through modern electrohomeopathic sciences.",
    specSelect: "Select Condition →",

    // Why Choose Us Section
    whyBadge: "Exceptional Healing Standards",
    whyHeading: "Why Patients Choose Arogya",
    whyTitle1: "24/7 Virtual Support",
    whyDesc1: "Round-the-clock digital messaging support for urgent inquiries and prescription assistance.",
    whyTitle2: "Experienced Doctor",
    whyDesc2: "Certified specialist with over 15 years of diagnosing and curing chronic diseases naturally.",
    whyTitle3: "Easy Online Booking",
    whyDesc3: "Select slots and coordinate dates smoothly from any mobile device, directly synchronizing with our sheet.",
    whyTitle4: "Trusted Holism",
    whyDesc4: "Completely organic herbal formulations. Zero toxic metals, zero side effects, only pure wellness.",

    // Footer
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
    navDownload: "डाउनलोड",
    btnBook: "अपॉइंटमेंट बुक करें",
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
    brandTitle: "आरोग्य इलेक्ट्रोहोम्योपैथिक",
    brandSubtitle: "प्राकृतिक चिकित्सा केंद्र",

    // Doctor Section
    docHeaderBadge: "प्राकृतिक स्वास्थ्य सेवा का मार्गदर्शन",
    docHeading: "इलेक्ट्रोहोम्योपैथिक उत्कृष्टता का मार्गदर्शन",
    docBio1: "हमारे वरिष्ठ इलेक्ट्रोहोम्योपैथिक चिकित्सक एक समर्पित विशेषज्ञ हैं, जिनके पास प्राकृतिक चिकित्सा में 15 से अधिक वर्षों का नैदानिक अनुभव है। स्पैजिरिक मेडिसिन और वानस्पतिक विज्ञान की गहरी समझ के साथ, उन्होंने पुरानी और जटिल स्वास्थ्य स्थितियों से पीड़ित 2,000 से अधिक रोगियों का सफलतापूर्वक इलाज किया है, जिससे उन्हें व्यक्तिगत और दुष्प्रभाव-मुक्त उपचार मिला है।",
    docBio2: "पारंपरिक चिकित्सा ज्ञान को आधुनिक नैदानिक निदान के साथ जोड़कर, हमारे विशेषज्ञ यह सुनिश्चित करते हैं कि प्रत्येक रोगी को एक अत्यधिक अनुकूलित उपचार योजना मिले। नैतिक अभ्यास, पारदर्शी देखभाल और जैविक हर्बल उपचारों में हमारा विश्वास प्राकृतिक और समग्र रूप से पूर्ण स्वास्थ्य को बहाल करने के हमारे मिशन का मार्गदर्शन करता है।",
    docExp: "15+ वर्ष नैदानिक अनुभव",
    docBadge1: "प्रमाणित विशेषज्ञ",
    docBadge2: "2,000+ खुश मरीज",

    // Specializations Section
    specBadge: "प्राकृतिक उपचार विशेषताएं",
    specHeading: "हमारी नैदानिक विशेषज्ञताएं",
    specSub: "आधुनिक इलेक्ट्रोहोम्योपैथिक विज्ञान के माध्यम से पुरानी और जटिल चिकित्सा स्थितियों का व्यापक उपचार।",
    specSelect: "बीमारी का चयन करें →",

    // Why Choose Us Section
    whyBadge: "असाधारण उपचार मानक",
    whyHeading: "मरीज आरोग्य को क्यों चुनते हैं",
    whyTitle1: "24/7 वर्चुअल सहायता",
    whyDesc1: "त्वरित पूछताछ और नुस्खे सहायता के लिए चौबीसों घंटे डिजिटल मैसेजिंग सहायता।",
    whyTitle2: "अनुभवी डॉक्टर",
    whyDesc2: "प्राकृतिक रूप से पुरानी बीमारियों के निदान और इलाज में 15 से अधिक वर्षों का प्रमाणित विशेषज्ञ अनुभव।",
    whyTitle3: "आसान ऑनलाइन बुकिंग",
    whyDesc3: "किसी भी मोबाइल डिवाइस से आसानी से स्लॉट का चयन करें और तिथियों का समन्वय करें, सीधे हमारी शीट के साथ सिंक हो रहा है।",
    whyTitle4: "विश्वसनीय समग्रता",
    whyDesc4: "पूरी तरह से जैविक हर्बल फॉर्मूलेशन। शून्य विषैली धातुएं, शून्य दुष्प्रभाव, केवल शुद्ध कल्याण।",

    // Footer
    footBio: "एक स्वच्छ, स्वस्थ भविष्य के लिए जैविक पौधों के अर्क और उन्नत इलेक्ट्रोहोम्योपैथिक समाधान पेश करने वाला आपका विश्वसनीय चिकित्सा स्थल।",
    footQuickNav: "त्वरित नेविगेशन",
    footPatientRes: "रोगी संसाधन",
    footLiveSheet: "लाइव अपॉइंटमेंट स्प्रेडशीट",
    footFaqs: "अक्सर पूछे जाने वाले प्रश्न (FAQs)",
    footPrivacy: "गोपनीयता नीति",
    footTerms: "सेवा की शर्तें",
    footContact: "संपर्क विवरण",
    footAddress: "झांसी, उत्तर प्रदेश, भारत",
    footSupport: "support@arogyaherbal.com",
    footRights: "आरोग्य इलेक्ट्रोहोम्योपैथिक केंद्र। सर्वाधिकार सुरक्षित।"
  }
};

// Hero slides data (English & Hindi)
const HERO_SLIDES = {
  en: [
    {
      image: "https://img.sanishtech.com/u/d327cb803e225ca46a76e7ef8af28753.jpeg",
      title: "Holistic Clinical Healing",
      subtitle: "Arogya Electrohomeopathic Center offers side-effect-free, organic medical guidance for chronic and complex health conditions."
    },
    {
      image: "https://img.sanishtech.com/u/9a3e112a9851b5fa90b4743cf9b7b9ae.jpeg",
      title: "A Welcoming Healing Space",
      subtitle: "Our modern clinic reception is designed to offer a calm and inviting environment for your recovery journey."
    },
    {
      image: "https://img.sanishtech.com/u/44b7842ab90dd51a190fc8e82d69d4d7.jpeg",
      title: "Natural Herbal Remedies",
      subtitle: "Harnessing the potent essence of botanical extracts to stimulate your body's natural healing potential."
    },
    {
      image: "https://img.sanishtech.com/u/44b7842ab90dd51a190fc8e82d69d4d7.jpeg",
      title: "Expert Medical Consultations",
      subtitle: "Sit down with our certified specialists for a comprehensive evaluation of your health and well-being."
    },
    {
      image: "https://lh3.googleusercontent.com/aida/AP1WRLtTFwPUes1RR56d96fL8craRh0mPiVNjAFsyfg8HpoLZUGjlPhTewHq6ZUPSh0JOpwMqulbYArPuyVCQxY5dqPn85abSRpr-QobxZw2oJtKBDDBKq6Mp5-6gWvqRl1FU_eQ_sNOouCI74JKkSccHzYfwwdzFqhKku3gqHJ1M9whGT1LzExIuFf9aMgRsA5lehCr0zjgrNzc3-0SpVIVbbO9SbE9ydjwW7EiK4NvS5cPJmbSztG7rQGMAOo",
      title: "Advanced Clinical Diagnostics",
      subtitle: "Utilizing modern technology to ensure precise diagnosis and effective treatment monitoring."
    },
    {
      image: "https://lh3.googleusercontent.com/aida/AP1WRLt69P9TYX97RkwaabLB8NzHz6OZPxrOukEeCjWv4bJxsH8NxdVub-MLJp8ja2iai4fNh0ZPxeESDkwmi7Qygas3yo_2LBVh6PGitF-tVZyTZ8ZMnbuX3IGUxuRqRPURJ6yz9bIBNo1h3tf75Xv0cvcaCAUdygaib8Dpb1IvOMw56D55qWI3M1R6qP7iUIPBTiuEQV7WDc9Xo4ZBsXKzKsg1Ew2N9YTsziHro2dxWrxdZpkKkemTZ-M5qOs",
      title: "Holistic Botanical Science",
      subtitle: "Integrating the wisdom of nature with medical intelligence for side-effect-free recovery."
    }
  ],
  hi: [
    {
      image: "https://img.sanishtech.com/u/d327cb803e225ca46a76e7ef8af28753.jpeg",
      title: "समग्र नैदानिक उपचार",
      subtitle: "आरोग्य इलेक्ट्रोहोम्योपैथिक सेंटर पुराने और जटिल स्वास्थ्य स्थितियों के लिए दुष्प्रभाव-मुक्त, जैविक चिकित्सा मार्गदर्शन प्रदान करता है।"
    },
    {
      image: "https://img.sanishtech.com/u/9a3e112a9851b5fa90b4743cf9b7b9ae.jpeg",
      title: "एक स्वागत योग्य उपचार स्थान",
      subtitle: "हमारा आधुनिक क्लिनिक रिसेप्शन आपकी पुनर्प्राप्ति यात्रा के लिए एक शांत और आकर्षक वातावरण प्रदान करने के लिए डिज़ाइन किया गया है।"
    },
    {
      image: "https://img.sanishtech.com/u/44b7842ab90dd51a190fc8e82d69d4d7.jpeg",
      title: "प्राकृतिक हर्बल उपचार",
      subtitle: "आपके शरीर की प्राकृतिक उपचार क्षमता को उत्तेजित करने के लिए वानस्पतिक अर्क के शक्तिशाली सार का उपयोग करना।"
    },
    {
      image: "https://img.sanishtech.com/u/44b7842ab90dd51a190fc8e82d69d4d7.jpeg",
      title: "विशेषज्ञ चिकित्सा परामर्श",
      subtitle: "अपने स्वास्थ्य और कल्याण के व्यापक मूल्यांकन के लिए हमारे प्रमाणित विशेषज्ञों के साथ बैठें।"
    },
    {
      image: "https://lh3.googleusercontent.com/aida/AP1WRLtTFwPUes1RR56d96fL8craRh0mPiVNjAFsyfg8HpoLZUGjlPhTewHq6ZUPSh0JOpwMqulbYArPuyVCQxY5dqPn85abSRpr-QobxZw2oJtKBDDBKq6Mp5-6gWvqRl1FU_eQ_sNOouCI74JKkSccHzYfwwdzFqhKku3gqHJ1M9whGT1LzExIuFf9aMgRsA5lehCr0zjgrNzc3-0SpVIVbbO9SbE9ydjwW7EiK4NvS5cPJmbSztG7rQGMAOo",
      title: "उन्नत नैदानिक निदान",
      subtitle: "सटीक निदान और प्रभावी उपचार निगरानी सुनिश्चित करने के लिए आधुनिक तकनीक का उपयोग करना।"
    },
    {
      image: "https://lh3.googleusercontent.com/aida/AP1WRLt69P9TYX97RkwaabLB8NzHz6OZPxrOukEeCjWv4bJxsH8NxdVub-MLJp8ja2iai4fNh0ZPxeESDkwmi7Qygas3yo_2LBVh6PGitF-tVZyTZ8ZMnbuX3IGUxuRqRPURJ6yz9bIBNo1h3tf75Xv0cvcaCAUdygaib8Dpb1IvOMw56D55qWI3M1R6qP7iUIPBTiuEQV7WDc9Xo4ZBsXKzKsg1Ew2N9YTsziHro2dxWrxdZpkKkemTZ-M5qOs",
      title: "समग्र वानस्पतिक विज्ञान",
      subtitle: "दुष्प्रभाव-मुक्त पुनर्प्राप्ति के लिए चिकित्सा खुफिया के साथ प्रकृति के ज्ञान को एकीकृत करना।"
    }
  ]
};

// Specializations from code.html (English & Hindi)
const SPECIALIZATIONS = {
  en: [
    {
      name: "Sciatica",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWKmShVDK_uzNKzXX8vxQBv9aLF7fn4R0Rs71sxJiXRUGMk1xxSOZJo6XZNFlPSLsqsoFd3tbS2bKLU9OWBwg1IAsl-UZplh8JWX3DmY2tL5AfYvXfRcsg1dluFmmJa5BtsM8BlgVBjL73DvkmSQF3i_L8iB84aibx95ZJ77LS1TGkP_1en3oANm2c4I_7gM0-VX0Ov0a4q8NWxYiYA_HbX7ZzeShRsOiTI66Ur3fli5KdiRcYTvqRX4hhib6WOJZK6j6ADJRHsl4",
      desc: "Targeting nerve decompression and inflammation reduction using custom natural extracts."
    },
    {
      name: "Thyroid",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB12UIG5U7WJmTsTtyk4vymEIwkCW3q0y7n5QENmpKYGjh8ADutzKLZ5B1TGANNQfo6phtzVk4_5-pjs2mggE_AjTtQZ6QEToWvzVO5K4xvVKL-4smjrEQmNHIq5frxWafpKMSEtRxbWXLlUD1Uz9AEeZutMn-AtnbmFPkp02P1qyuzrOU6xzSsVyCZ08XxbBb9N3nCsb1VcfchnVnWrowc4oRrp05nA131k2ZXCo7IckUWUDiLPNEo2hZpM2jlgzGiIj-V5PFrF8U",
      desc: "Rebalancing endocrine pathways naturally without lifelong synthetic hormones."
    },
    {
      name: "Fibroid",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKsqHa4LFUOewBCqCrziUyNBT5v9fhFUzUVXXRlNrsfuueORr3fwj5tc_SiQT95t7NNtOs80v0--FS4fl5aU0AnD-9CnmJGzThqQbYzhPtov9uuTG__H5eeKuQoogrIbvg07pTyCaVJfL3bVJGEFq7eT4OGIXPaQ_OB1zDS5KgLR0mF5t06l6a3MvHKEiWkmufEX8P-S8vegkV6XmhpqN9omwxRggtJHTZQ5LFp0zn5AbIFuMR9nae6CpZq-7PPlrEfiGleqZyoOA",
      desc: "Organic botanical formulas aimed at naturally dissolving uterine fibroids safely."
    },
    {
      name: "Asthma",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuChUGiexad53KraBQtCsnlxzOrGarET5F3cPmGM8zvf2dE7IpomqsDtAhusjlHitQanZ9Vivksxg7drwT9ZoLkFABAv-lxquIiWCG0Qo44b7sf2nAjxymnkE9jzycrQxzVChwyDLtl6mFmzbBXl_N7xCsLVNgjY6knTGHRiwS4nq4uIAiXLqXVnWGYlb8QHKhzuSOccCOSONuOuuAZRiBI3k_w2f2uk15WbE0v2L3iGMY2GyJ5-RF2ca54xLUCh30aN3b1PnBtvu-4",
      desc: "Improving respiratory capacity and calming bronchial hypersensitivity naturally."
    },
    {
      name: "Migraine",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB99EpyBtPv5IzOmAkM4rpufLEZ9pHpsE0cngj6qX2CewTEUHNNRpahh2pK5FoxLO_-4xFffQAeM3W2mN7pnpF4peJngYF_PpEGZlYyMhNXka6ThdPA9Y9VaJPamG19nVldO_AmB71ShH63TF6GQiPLGV2c2dwW9D_SzmfVUvImHxgwma3-LnHa21h2v5CLERnYisCFIIJhWXwVd13Fhg1jVCe5g5jEHRLwVsS2RZxueqCA2q5Al4aarMdj-Ox6I7ZGj5_5pKwCYZs",
      desc: "Reducing neurological spasm frequency and intensity using targeted herbal blends."
    },
    {
      name: "Obesity",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCG5OO1IyGOCLmHPbhmiYzh8qaRFA_iFocBKkYhvlCXdptzFq4lUibqjseNhx4hhn_MMzcFajxnAnJtfKGqSYFKkIApzmSQ_P6lmuFgrd6716hU9AuM-qvx2yaYit_LYnmXCXHIm0aS5PpLJY4SrBvGRvJUGAbEplRhPlO4HuWZeSOMu9TbOls1nICo2d-Ctf2jCOmj5kw7YI-TrLv70IkR4q5veW6STnUZ0WBIg3LVSszovgRZIKHunr0OUiG0HRGPxEuxGu-dn2M",
      desc: "Enhancing metabolic speed and systemic detoxification for sustained weight health."
    },
    {
      name: "Joint Pain",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDMEGuyTh1k8qs3L1cg86S-0rBofCZqTVkkHQ2_Jp1BE1LfIOgsZn9QiEj2CWVMeryZ_bpnWrRJg4MgTypPGzw1EAUA0xZJKfybSU1mpeqJiQcsCdH_IYUWGXoyAyP7UpdK8Kl8ZFhOVsnubC9tkh7ixLE0FCvE9h6GxStorMLssmdK8VRDwkXHjPXhF3uIb26k4Y5BjfY3b4hB2-Zf2eaLsYijHjvuetWeu4cB8_KZQ-m2fFwy7fUYffBk63nu4uoAcaBQQnFJ4hg",
      desc: "Relieving rheumatoid and osteoarthritic inflammation to restore active mobility."
    },
    {
      name: "PCOS",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAj7f64N1xSkOWQtKQQlex7PbY9G1B0-EbqAMa5g2xlNRxXZ5HctyaZHhiyPz6f0V9MxxbLbn-JKHWkx1EY6Us7_CIvCSwaiHWC06OeTaZqzlK54klbVF1B0oPJePJVBFvmwJFF05TK9ikNtHGQRTXbLu16w5lRC95isFRxjnI75RmR45LKFlcShEEX3XA6GcnHXyPluLT-qfDgoM9f7Fs0Wf1bDrIxGssyNdxVYQFE2DwvkBINP3w9wREI22IkpizF5JRe_Kwrxi8",
      desc: "Regulating ovarian function and restoring hormonal harmony through plant chemistry."
    }
  ],
  hi: [
    {
      name: "साइटिका (Sciatica)",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWKmShVDK_uzNKzXX8vxQBv9aLF7fn4R0Rs71sxJiXRUGMk1xxSOZJo6XZNFlPSLsqsoFd3tbS2bKLU9OWBwg1IAsl-UZplh8JWX3DmY2tL5AfYvXfRcsg1dluFmmJa5BtsM8BlgVBjL73DvkmSQF3i_L8iB84aibx95ZJ77LS1TGkP_1en3oANm2c4I_7gM0-VX0Ov0a4q8NWxYiYA_HbX7ZzeShRsOiTI66Ur3fli5KdiRcYTvqRX4hhib6WOJZK6j6ADJRHsl4",
      desc: "कस्टम प्राकृतिक अर्क का उपयोग करके तंत्रिका संपीड़न और सूजन में कमी को लक्षित करना।"
    },
    {
      name: "थायराइड (Thyroid)",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB12UIG5U7WJmTsTtyk4vymEIwkCW3q0y7n5QENmpKYGjh8ADutzKLZ5B1TGANNQfo6phtzVk4_5-pjs2mggE_AjTtQZ6QEToWvzVO5K4xvVKL-4smjrEQmNHIq5frxWafpKMSEtRxbWXLlUD1Uz9AEeZutMn-AtnbmFPkp02P1qyuzrOU6xzSsVyCZ08XxbBb9N3nCsb1VcfchnVnWrowc4oRrp05nA131k2ZXCo7IckUWUDiLPNEo2hZpM2jlgzGiIj-V5PFrF8U",
      desc: "जीवन भर के सिंथेटिक हार्मोन के बिना प्राकृतिक रूप से अंतःस्रावी मार्गों को पुनर्संतुलित करना।"
    },
    {
      name: "फाइब्रॉएड (Fibroid)",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKsqHa4LFUOewBCqCrziUyNBT5v9fhFUzUVXXRlNrsfuueORr3fwj5tc_SiQT95t7NNtOs80v0--FS4fl5aU0AnD-9CnmJGzThqQbYzhPtov9uuTG__H5eeKuQoogrIbvg07pTyCaVJfL3bVJGEFq7eT4OGIXPaQ_OB1zDS5KgLR0mF5t06l6a3MvHKEiWkmufEX8P-S8vegkV6XmhpqN9omwxRggtJHTZQ5LFp0zn5AbIFuMR9nae6CpZq-7PPlrEfiGleqZyoOA",
      desc: "गर्भाशय फाइब्रॉएड को प्राकृतिक रूप से सुरक्षित रूप से घोलने के उद्देश्य से जैविक वानस्पतिक सूत्र।"
    },
    {
      name: "अस्थमा (Asthma)",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuChUGiexad53KraBQtCsnlxzOrGarET5F3cPmGM8zvf2dE7IpomqsDtAhusjlHitQanZ9Vivksxg7drwT9ZoLkFABAv-lxquIiWCG0Qo44b7sf2nAjxymnkE9jzycrQxzVChwyDLtl6mFmzbBXl_N7xCsLVNgjY6knTGHRiwS4nq4uIAiXLqXVnWGYlb8QHKhzuSOccCOSONuOuuAZRiBI3k_w2f2uk15WbE0v2L3iGMY2GyJ5-RF2ca54xLUCh30aN3b1PnBtvu-4",
      desc: "श्वसन क्षमता में सुधार और प्राकृतिक रूप से ब्रोन्कियल अतिसंवेदनशीलता को शांत करना।"
    },
    {
      name: "माइग्रेन (Migraine)",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB99EpyBtPv5IzOmAkM4rpufLEZ9pHpsE0cngj6qX2CewTEUHNNRpahh2pK5FoxLO_-4xFffQAeM3W2mN7pnpF4peJngYF_PpEGZlYyMhNXka6ThdPA9Y9VaJPamG19nVldO_AmB71ShH63TF6GQiPLGV2c2dwW9D_SzmfVUvImHxgwma3-LnHa21h2v5CLERnYisCFIIJhWXwVd13Fhg1jVCe5g5jEHRLwVsS2RZxueqCA2q5Al4aarMdj-Ox6I7ZGj5_5pKwCYZs",
      desc: "लक्षित हर्बल मिश्रणों का उपयोग करके न्यूरोलॉजिकल ऐंठन की आवृत्ति और तीव्रता को कम करना।"
    },
    {
      name: "मोटापा (Obesity)",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCG5OO1IyGOCLmHPbhmiYzh8qaRFA_iFocBKkYhvlCXdptzFq4lUibqjseNhx4hhn_MMzcFajxnAnJtfKGqSYFKkIApzmSQ_P6lmuFgrd6716hU9AuM-qvx2yaYit_LYnmXCXHIm0aS5PpLJY4SrBvGRvJUGAbEplRhPlO4HuWZeSOMu9TbOls1nICo2d-Ctf2jCOmj5kw7YI-TrLv70IkR4q5veW6STnUZ0WBIg3LVSszovgRZIKHunr0OUiG0HRGPxEuxGu-dn2M",
      desc: "स्थायी वजन स्वास्थ्य के लिए चयापचय गति और प्रणालीगत विषहरण को बढ़ाना।"
    },
    {
      name: "जोड़ों का दर्द (Joint Pain)",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDMEGuyTh1k8qs3L1cg86S-0rBofCZqTVkkHQ2_Jp1BE1LfIOgsZn9QiEj2CWVMeryZ_bpnWrRJg4MgTypPGzw1EAUA0xZJKfybSU1mpeqJiQcsCdH_IYUWGXoyAyP7UpdK8Kl8ZFhOVsnubC9tkh7ixLE0FCvE9h6GxStorMLssmdK8VRDwkXHjPXhF3uIb26k4Y5BjfY3b4hB2-Zf2eaLsYijHjvuetWeu4cB8_KZQ-m2fFwy7fUYffBk63nu4uoAcaBQQnFJ4hg",
      desc: "सक्रिय गतिशीलता को बहाल करने के लिए संधिशोथ और ऑस्टियोआर्थराइटिस की सूजन से राहत।"
    },
    {
      name: "पीसीओएस (PCOS)",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAj7f64N1xSkOWQtKQQlex7PbY9G1B0-EbqAMa5g2xlNRxXZ5HctyaZHhiyPz6f0V9MxxbLbn-JKHWkx1EY6Us7_CIvCSwaiHWC06OeTaZqzlK54klbVF1B0oPJePJVBFvmwJFF05TK9ikNtHGQRTXbLu16w5lRC95isFRxjnI75RmR45LKFlcShEEX3XA6GcnHXyPluLT-qfDgoM9f7Fs0Wf1bDrIxGssyNdxVYQFE2DwvkBINP3w9wREI22IkpizF5JRe_Kwrxi8",
      desc: "पादप रसायन विज्ञान के माध्यम से डिम्बग्रंथि के कार्य को विनियमित करना और हार्मोनल सद्भाव को बहाल करना।"
    }
  ]
};

export default function LandingPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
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

  // Auto slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES[language].length);
    }, 6000);
    return () => clearInterval(timer);
  }, [language]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES[language].length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES[language].length) % HERO_SLIDES[language].length);
  };

  return (
    <>
      {/* Navigation Header */}
      <header className="fixed top-0 left-0 right-0 z-50 h-20 bg-surface/90 backdrop-blur-md border-b border-outline-variant/30 flex justify-between items-center px-6 md:px-16 max-w-7xl mx-auto rounded-b-2xl shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-container rounded-full flex items-center justify-center shadow-md">
            <span className="material-symbols-outlined text-on-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              medical_services
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-manrope text-lg font-bold text-primary tracking-tight leading-none">
              {t.brandTitle}
            </span>
            <span className="text-[10px] text-secondary font-semibold uppercase tracking-wider mt-0.5">
              {t.brandSubtitle}
            </span>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-8">
          <Link href="/" className="font-worksans text-sm font-semibold text-secondary hover:text-primary transition-colors">
            {t.navHome}
          </Link>
          <a href="#about" className="font-worksans text-sm text-on-surface-variant hover:text-secondary transition-colors">
            {t.navAbout}
          </a>
          <a href="#specializations" className="font-worksans text-sm text-on-surface-variant hover:text-secondary transition-colors">
            {t.navSpecs}
          </a>
          <a href="#features" className="font-worksans text-sm text-on-surface-variant hover:text-secondary transition-colors">
            {t.navWhyUs}
          </a>
          <Link 
            href="/downloads"
            className="font-worksans text-sm text-on-surface-variant hover:text-secondary transition-colors"
          >
            {t.navDownload}
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          {/* Language Switcher Toggle */}
          <div className="flex items-center gap-1 border border-outline-variant/40 bg-surface-container-low p-1 rounded-xl shadow-inner">
            <button
              onClick={() => changeLanguage("en")}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold tracking-wider transition-all cursor-pointer ${
                language === "en"
                  ? "bg-secondary text-white shadow-sm"
                  : "text-on-surface-variant hover:bg-surface-container"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => changeLanguage("hi")}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold tracking-wider transition-all cursor-pointer ${
                language === "hi"
                  ? "bg-secondary text-white shadow-sm"
                  : "text-on-surface-variant hover:bg-surface-container"
              }`}
            >
              हिंदी
            </button>
          </div>

          <Link href="/book" className="bg-primary-container text-on-primary px-5 py-2.5 rounded-xl font-worksans text-sm font-semibold hover:opacity-95 active:scale-98 transition-all shadow-md shadow-primary-container/20">
            {t.btnBook}
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <div id="hero-slider" className="relative w-full aspect-[16/9] max-h-[500px] md:max-h-[650px] overflow-hidden bg-surface-dim mt-20">
        <div className="h-full relative w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 w-full h-full"
            >
              {/* Slide Image */}
              <img
                className="w-full h-full object-contain mx-auto"
                src={HERO_SLIDES[language][currentSlide].image}
                alt="Clinic Slide"
              />
              {/* Overlay with translated texts */}
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-center p-6">
                <div className="max-w-3xl space-y-4 text-white font-manrope">
                  <h1 className="font-manrope text-3xl md:text-5xl font-extrabold drop-shadow-lg leading-tight">
                    {HERO_SLIDES[language][currentSlide].title}
                  </h1>
                  <p className="font-worksans text-sm md:text-base opacity-90 max-w-xl mx-auto drop-shadow-md leading-relaxed">
                    {HERO_SLIDES[language][currentSlide].subtitle}
                  </p>
                  <div className="flex flex-wrap justify-center gap-4 pt-2">
                    <Link href="/book" className="bg-secondary hover:bg-secondary-container hover:text-on-secondary-container text-white px-6 py-3 rounded-xl font-worksans text-xs font-bold transition-all shadow-md active:scale-95">
                      {t.btnBook}
                    </Link>
                    <a href="#about" className="bg-white/10 backdrop-blur-md border border-white/30 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-worksans text-xs font-bold transition-all active:scale-95">
                      {t.navAbout}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/35 rounded-full flex items-center justify-center text-white hover:bg-primary transition-all duration-300 z-20 cursor-pointer shadow-lg hover:scale-105 active:scale-95"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/35 rounded-full flex items-center justify-center text-white hover:bg-primary transition-all duration-300 z-20 cursor-pointer shadow-lg hover:scale-105 active:scale-95"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Pagination Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {HERO_SLIDES[language].map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? "bg-white scale-125" : "bg-white/40 hover:bg-white/60"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* About Our Doctor Section */}
      <section id="about" className="py-24 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -left-4 top-4 w-full h-full border-2 border-secondary rounded-2xl -z-10"></div>
            <img
              className="w-full rounded-2xl shadow-xl aspect-square object-cover"
              src="https://img.sanishtech.com/u/bd4604382e3066481aa9af8bb4ca84b9.jpeg"
              alt="WhatsApp Image 2026-07-02 at 11.25.31 PM"
              width={524}
              height={490}
              loading="lazy"
            />
            <div className="absolute -bottom-6 -right-6 bg-primary p-6 rounded-2xl text-white shadow-xl">
              <p className="font-manrope text-3xl font-bold">15+ Years</p>
              <p className="font-worksans text-xs opacity-80 uppercase tracking-widest font-semibold mt-1">
                {t.docExp}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-[2px] bg-secondary"></div>
              <span className="text-secondary font-bold uppercase tracking-widest text-xs font-worksans">
                {t.docHeaderBadge}
              </span>
            </div>
            <h2 className="font-manrope text-3xl md:text-4xl font-bold text-on-surface leading-tight">
              {t.docHeading}
            </h2>
            <p className="font-worksans text-base text-on-surface-variant leading-relaxed">
              {t.docBio1}
            </p>
            <p className="font-worksans text-base text-on-surface-variant leading-relaxed">
              {t.docBio2}
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary-container/50 flex items-center justify-center text-secondary">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="font-worksans font-semibold text-sm">{t.docBadge1}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary-container/50 flex items-center justify-center text-secondary">
                  <Users className="w-5 h-5" />
                </div>
                <span className="font-worksans font-semibold text-sm">{t.docBadge2}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Specializations Section */}
      <section id="specializations" className="py-24 bg-surface-container-low px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-3">
            <span className="text-secondary font-bold uppercase tracking-widest text-xs">
              {t.specBadge}
            </span>
            <h2 className="font-manrope text-3xl md:text-4xl font-bold text-on-surface">
              {t.specHeading}
            </h2>
            <p className="text-on-surface-variant max-w-xl mx-auto text-sm">
              {t.specSub}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SPECIALIZATIONS[language].map((spec, i) => (
              <motion.div
                key={spec.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group bg-white rounded-2xl border border-outline-variant/30 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full border-l-4 border-l-secondary"
              >
                <div className="aspect-square relative overflow-hidden bg-surface-dim">
                  <img
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    src={spec.image}
                    alt={spec.name}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <span className="text-white text-xs font-semibold flex items-center gap-1">
                      {t.btnBook} <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-grow justify-between">
                  <div>
                    <h3 className="font-manrope text-lg font-bold text-on-surface group-hover:text-secondary transition-colors mb-2">
                      {spec.name}
                    </h3>
                    <p className="font-worksans text-xs text-on-surface-variant leading-relaxed">
                      {spec.desc}
                    </p>
                  </div>
                  <Link
                    href={`/book?specialization=${encodeURIComponent(SPECIALIZATIONS.en[i].name)}`}
                    className="text-xs text-secondary font-bold mt-4 flex items-center gap-1 hover:underline"
                  >
                    {t.specSelect}
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="features" className="py-24 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-2">
          <span className="text-secondary font-bold uppercase tracking-widest text-xs">
            {t.whyBadge}
          </span>
          <h2 className="font-manrope text-3xl md:text-4xl font-bold text-on-surface">
            {t.whyHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            {
              icon: <Headphones className="w-8 h-8 text-secondary" />,
              title: t.whyTitle1,
              desc: t.whyDesc1
            },
            {
              icon: <Activity className="w-8 h-8 text-secondary" />,
              title: t.whyTitle2,
              desc: t.whyDesc2
            },
            {
              icon: <Calendar className="w-8 h-8 text-secondary" />,
              title: t.whyTitle3,
              desc: t.whyDesc3
            },
            {
              icon: <CheckCircle className="w-8 h-8 text-secondary" />,
              title: t.whyTitle4,
              desc: t.whyDesc4
            }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="p-8 bg-white border border-outline-variant/30 rounded-2xl text-center hover:shadow-lg transition-all duration-300 border-t-4 border-t-secondary flex flex-col justify-between"
            >
              <div className="w-16 h-16 bg-secondary-container/30 rounded-full flex items-center justify-center mx-auto mb-6">
                {item.icon}
              </div>
              <div>
                <h3 className="font-manrope text-lg font-bold mb-3 text-on-surface">
                  {item.title}
                </h3>
                <p className="text-on-surface-variant font-worksans text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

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
              <li><a href="#about" className="hover:text-secondary-fixed transition-colors">{t.navAbout}</a></li>
              <li><a href="#specializations" className="hover:text-secondary-fixed transition-colors">{t.navSpecs}</a></li>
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

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
        {/* WhatsApp Support */}
        <motion.a
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-[#20ba56] transition-colors cursor-pointer"
          href="https://wa.me/918318520061"
          target="_blank"
          rel="noopener noreferrer"
          title="WhatsApp Support"
        >
          <svg fill="currentColor" className="w-7 h-7" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
            <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.562 6.562 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"></path>
          </svg>
        </motion.a>
        
        {/* Book Calendar Button */}
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
          <Link
            className="w-14 h-14 bg-secondary text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-secondary-container transition-colors cursor-pointer"
            href="/book"
            title="Book Online Now"
          >
            <Calendar className="w-7 h-7" />
          </Link>
        </motion.div>
      </div>
    </>
  );
}

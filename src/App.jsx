import { useEffect, useRef, useState } from "react";

const WA = "https://wa.me/8619811976744";
const wa = (t) => `${WA}?text=${encodeURIComponent(t)}`;

/* ---------- Complete Top-to-Bottom Translations (EN, BN, ZH, ID, HI, RU, FR, AR) ---------- */
const LANGUAGES = [
  { code: "EN", label: "English", short: "EN" },
  { code: "BN", label: "বাংলা", short: "বাংলা" },
  { code: "ZH", label: "中文 (简体)", short: "中文" },
  { code: "ID", label: "Indonesia", short: "ID" },
  { code: "HI", label: "हिन्दी", short: "हिन्दी" },
  { code: "RU", label: "Русский", short: "RU" },
  { code: "FR", label: "Français", short: "FR" },
  { code: "AR", label: "العربية", short: "AR" },
];

const TRANSLATIONS = {
  EN: {
    nav: {
      home: "Home",
      about: "About Us",
      services: "Services",
      treatments: "Treatments",
      stories: "Stories",
      partners: "Partners",
      blogs: "Blogs",
    },
    heroTitle: "Advancing Medical Innovation & Global Healthcare Excellence",
    heroSub:
      "Uniting multidisciplinary clinicians, biomedical engineers, and premier clinical institutions to deliver trusted patient care and medical research.",
    teamBadge: "OUR MULTIDISCIPLINARY TEAM",
    teamTitle: "Clinical & Engineering Foundation",
    teamIntro:
      "SQUARE MEDTECH is built by a team of trained healthcare professionals and engineers working together to advance practical MedTech development and clinical care:",
    teamClosing:
      "Together, our team combines hands-on experience in clinical research, regulatory affairs, medical data management, and direct patient care—focusing on continuous improvement and real-world medical solutions.",
    specialties: [
      [
        "Cardiovascular Medicine",
        "Ultra-sonography",
        "Dentistry",
      ],
      [
        "Orthopedic Surgery",
        "General Practitioners",
        "Engineering Professionals",
      ],
    ],
    ecoBadge: "MEDICAL ECOSYSTEM",
    ecoTitle: "Multidisciplinary Medical Ecosystem",
    ecoSub:
      "SQUARE MEDTECH delivers specialized healthcare, research, and sourcing services through five dedicated subsidiaries:",
    replayOrbit: "Replay Orbit Flow",
    parentHub: "Parent Hub",
    parentHubSub: "MedTech R&D & Healthcare Hub",
    subDesc: {
      medtrust: "International Patients Care & Doctors Training",
      advisory: "Professional R&D & Regulatory Advisory",
      jismt: "International Peer-Reviewed Journal",
      great: "Medical Product Sourcing & Equipment",
      edutrust: "International Education Consultation",
    },
    wingsBadge: "DEDICATED CLINICAL SUBSIDIARY OF SQUARE MEDTECH",
    wingsTitle: "Two Specialized Wings for Patients & Physicians",
    wingsSub:
      "SQUARE MEDTRUST operates as a patient- and doctor-centric clinical subsidiary focused on two primary pillars:",
    wing1Tag: "Wing 01 • Patient Care",
    wing1Title: "International Patients Care",
    wing1Bullets: [
      "Second Medical Opinions & MDT Board Reviews",
      "Online Physician Consultations & Treatment Customization",
      "End-to-End Hospital Referral & Care Coordination in China",
    ],
    wing1Btn: "Explore Patient Care",
    wing2Tag: "Wing 02 • Medical Fellowship",
    wing2Title: "International Doctors Training",
    wing2Bullets: [
      "Clinical Mentorship & Hands-On Hospital Exposure in China",
      "30 Medical Specialties Covered with Structured 6-Step Entry",
      "Official Certificate of Completion for Visiting Physicians",
    ],
    wing2Btn: "Explore Doctors Care",

    docCareBadge: "GLOBAL PHYSICIAN & RESEARCH ECOSYSTEM",
    docCareTitle: "International Doctors Care",
    docCareSub:
      "Empowering physicians, clinical researchers, and healthcare institutions with hands-on clinical training in China, research advisory, open-access publishing, and certified medical sourcing.",
    tabs: [
      { id: "A", code: "01", title: "Doctors Training", sub: "Square MedTrust" },
      { id: "B", code: "02", title: "Research Consulting", sub: "Square Advisory" },
      { id: "C", code: "03", title: "Research Journal", sub: "www.jnlsmt.org" },
      { id: "D", code: "04", title: "Product Sourcing", sub: "Great Square" },
    ],

    tabA: {
      tag: "SQUARE MEDTRUST CLINICAL FELLOWSHIP",
      heading: "International Doctors Training Programs",
      desc: "Square MedTrust offers International Doctors Training Programs designed to enhance clinical knowledge, specialty skills, and international medical exposure through structured training opportunities in top Chinese hospitals.",
      highlights: [
        "Bedside Clinical Practice & Real Hospital Cases",
        "1-on-1 Mentorship by Experienced Specialists in China",
        "Modern Care Environments, Simulation & Research Exposure",
      ],
      stats: [
        { num: "30", label: "Specialties Covered" },
        { num: "6", label: "Step Application Process" },
        { num: "1", label: "Certificate of Completion" },
      ],
      durLabel: "Flexible Training Duration",
      durNote:
        "Duration varies according to specialty and format—from short clinical placements to fellowship-style programs. Once your pathway is verified, your schedule is finalized.",
      durations: [
        { id: "1w", label: "1 Week", format: "Focused Ward Observership & Clinical Exposure" },
        { id: "2w", label: "2 Weeks", format: "Intensive Specialty Shadowing & Case Reviews" },
        { id: "3w", label: "3 Weeks", format: "Applied Skill Labs & Teaching Rounds" },
        { id: "1m", label: "1 Month", format: "Short Clinical Placement & Supervised Practice" },
        { id: "2m", label: "2 Months", format: "Cross-Department Rotation & Hands-On Training" },
        { id: "3m", label: "3 Months", format: "Advanced Specialty Immersion & Clinical Research" },
        { id: "6m", label: "6 Months", format: "Extended Clinical Attachment & Simulation Mastery" },
        { id: "1y", label: "1 Year", format: "Comprehensive Fellowship-Style Clinical Program" },
      ],
      pathwayTitle: "6-Step Enrollment to Certificate Pathway",
      steps: [
        { n: "01", t: "Start Enrollment", d: "Share background, specialty & goals" },
        { n: "02", t: "Credential Assessment", d: "Panel verifies clinical credentials" },
        { n: "03", t: "Pathway Matching", d: "Matched to department & duration" },
        { n: "04", t: "Supervised Practice", d: "Hands-on specialist mentorship" },
        { n: "05", t: "Progress Evaluation", d: "Clinical competencies measured" },
        { n: "06", t: "Program Completion", d: "Official certificate awarded" },
      ],
      discTitle: "30 Clinical Disciplines Covered",
      disciplines: [
        "Cardiology",
        "Respiratory",
        "Endocrine",
        "Eye Surgery",
        "Ear Surgery",
        "Dental Surgery",
        "Oncology",
        "Hematology",
        "Neurology",
        "Orthopedics",
        "Gastroenterology",
        "Traditional Chinese Medicine",
        "Nephrology",
        "Urology",
        "General Surgery",
        "Internal Medicine",
        "Pediatrics",
        "Gynecology",
        "Geriatrics",
        "Critical Care",
        "Rehabilitation",
        "Radiology",
        "Nuclear Medicine",
        "Radiotherapy",
        "Emergency Medicine",
        "Stem Cell Therapy",
        "AI in Medicine",
        "Infectious Diseases",
        "Dermatology",
        "Psychiatry",
      ],
      ctaPrimary: "Apply for Doctors Training",
    },

    tabB: {
      tag: "SQUARE ADVISORY & CRO SOLUTIONS",
      heading: "Research Consulting Services",
      desc: "We provide sophisticated and value-driven clinical consulting services for researchers, university scholars, faculty members, graduate students, and healthcare professionals—helping you navigate clinical research with confidence while maintaining full ownership of your scientific work.",
      pillars: [
        "EU MDR, FDA & NMPA Regulatory Strategy",
        "Clinical Trials, CRO & PMCF Support",
        "Streamlined Clinical Data Management",
      ],
      items: [
        { title: "Research Mentorship Program", sub: "1-on-1 guidance from study ideation to clinical execution" },
        { title: "Manuscript Writing Assistance", sub: "Scientific structuring, academic editing & journal readiness" },
        { title: "Research Protocol Development", sub: "Rigorous study design, inclusion criteria & clinical endpoints" },
        { title: "Statistical Analysis Support", sub: "Biostatistics, sample size calculation & data modeling" },
        { title: "Practical Clinical Implementation Guidance", sub: "Translating protocols into real hospital workflows" },
        { title: "Literature Review & Meta-Analysis Support", sub: "Systematic evidence synthesis & PRISMA-compliant reviews" },
        { title: "Ethics & Regulatory Guidance", sub: "IRB/ethics committee dossiers & global compliance" },
        { title: "Grant & Thesis Support", sub: "Proposal framing for academic theses & research funding" },
        { title: "Regulatory Strategy & Navigation", sub: "QMS, technical files & EU MDR / FDA / NMPA pathways" },
        { title: "Budgeting & Resource Planning for Studies", sub: "Accurate trial cost estimation & resource allocation" },
      ],
      ctaPrimary: "Consult Research Advisory Team",
    },

    tabC: {
      tag: "OPEN-ACCESS PEER-REVIEWED JOURNAL (ISSN 2789-1234)",
      heading: "Journal of International Square MedTech (JISMT)",
      desc: "A multidisciplinary, double-blind peer-reviewed, open-access platform dedicated to advancing knowledge across medical sciences, biomedical engineering, and healthcare innovation—featuring an average 14-day review turnaround.",
      badges: [
        "ISSN 2789-1234",
        "Double-Blind Peer Review",
        "14-Day Avg. Review Turnaround",
        "100% Open Access",
      ],
      pubTitle: "Publication Opportunities",
      items: [
        { title: "Original Research Articles", sub: "Empirical clinical, biomedical & translational studies" },
        { title: "Clinical Studies", sub: "Observational trials, surgical outcomes & patient cohorts" },
        { title: "Case Reports", sub: "Novel diagnostic findings & rare therapeutic insights" },
        { title: "Review Articles", sub: "Narrative, scoping, systematic reviews & meta-analyses" },
        { title: "Medical Technology Research", sub: "Biosensors, medical imaging, robotics & AI diagnostics" },
        { title: "Healthcare Innovation Papers", sub: "Clinical protocols, digital health & hospital systems" },
      ],
      ctaPrimary: "Click to Visit Our Journal (www.jnlsmt.org)",
      ctaSecondary: "Inquire Manuscript Submission",
    },

    tabD: {
      tag: "GREAT SQUARE GLOBAL MEDICAL SUPPLY",
      heading: "Medical Product Sourcing Service",
      desc: "Square MedTech assists doctors, hospitals, and healthcare institutions in sourcing reliable, regulatory-compliant medical products and healthcare technologies through trusted international networks.",
      items: [
        { title: "Medical Devices", sub: "Certified interventional, surgical & specialty clinical devices" },
        { title: "Diagnostic Equipment", sub: "Ultrasound, imaging, point-of-care & analytical systems" },
        { title: "Hospital Equipment", sub: "ICU, operating theater, ward & rehabilitation infrastructure" },
        { title: "Healthcare Consumables", sub: "Sterile clinical disposables, surgical supplies & PPE" },
        { title: "Research & Laboratory Products", sub: "Biomedical lab instruments, reagents & testing kits" },
        { title: "Innovative Medical Technologies", sub: "Next-gen smart health monitors & AI-assisted clinical tools" },
      ],
      ctaPrimary: "Request Medical Sourcing Quote",
    },

    footerAbout:
      "Advancing medical technology, clinical research, and trusted international patient care between China and Bangladesh.",
    footerOffices: "Our Offices",
    chinaLabel: "China:",
    chinaAddr:
      "436, Building D, No. 48 Gaofu Center, Gonghe Industrial Road, Bao'an, Shenzhen, Guangdong, China. ZIP Code: 518000.",
    dhakaLabel: "Dhaka:",
    dhakaAddr:
      "Room No: 4, Level 11, Medona Tower, 28 Mohakhali C/A, Dhaka, Bangladesh, Postal Code: 1213.",
    footerWebsites: "Official Websites",
    footerReady: "Are You Ready To Start ?",
    footerReadySub:
      "For medical case evaluations, hospital referrals, or doctor training inquiries, connect with our team directly:",
    emailPlaceholder: "Enter Email or Inquiry",
    contactBtn: "Contact Us",
    copyright: "Copyright © Square Med Tech | All Rights Reserved",
    waSupport: "Direct WhatsApp Support",
  },

  BN: {
    nav: {
      home: "হোম",
      about: "আমাদের সম্পর্কে",
      services: "সেবাসমূহ",
      treatments: "চিকিৎসা",
      stories: "সাফল্যের গল্প",
      partners: "পার্টনার",
      blogs: "ব্লগ",
    },
    heroTitle: "আধুনিক মেডিকেল উদ্ভাবন ও বিশ্বমানের চিকিৎসাসেবায় আস্থার প্রতীক",
    heroSub:
      "অভিজ্ঞ চিকিৎসক, বায়োমেডিকেল ইঞ্জিনিয়ার এবং শীর্ষস্থানীয় হাসপাতালের সমন্বয়ে নির্ভরযোগ্য চিকিৎসাসেবা ও ক্লিনিক্যাল গবেষণা।",
    teamBadge: "আমাদের মাল্টিডিসিপ্লিনারি টিম",
    teamTitle: "ক্লিনিক্যাল ও ইঞ্জিনিয়ারিং ফাউন্ডেশন",
    teamIntro:
      "স্কয়ার মেডটেক প্রশিক্ষিত চিকিৎসক ও বায়োমেডিকেল ইঞ্জিনিয়ারদের সমন্বয়ে গঠিত একটি দল, যারা বাস্তবমুখী মেডিকেল প্রযুক্তি ও উন্নত চিকিৎসাসেবা নিশ্চিতে কাজ করছে:",
    teamClosing:
      "আমাদের টিমের ক্লিনিক্যাল গবেষণা, রেগুলেটরি অ্যাফেয়ার্স, মেডিকেল ডেটা ম্যানেজমেন্ট এবং সরাসরি রোগী পরিচর্যার সম্মিলিত অভিজ্ঞতা বিশ্বমানের চিকিৎসা সমাধানে ভূমিকা রাখছে।",
    specialties: [
      [
        "কার্ডিওভাসকুলার মেডিসিন",
        "আল্ট্রা-সোনোগ্রাফি",
        "ডেন্টিস্ট্রি (দন্ত চিকিৎসা)",
      ],
      [
        "অর্থোপেডিক সার্জারি",
        "জেনারেল প্র্যাকটিশনারস",
        "ইঞ্জিনিয়ারিং প্রফেশনালস",
      ],
    ],
    ecoBadge: "মেডিকেল ইকোসিস্টেম",
    ecoTitle: "মাল্টিডিসিপ্লিনারি মেডিকেল ইকোসিস্টেম",
    ecoSub:
      "স্কয়ার মেডটেক পাঁচটি বিশেষায়িত সহযোগী প্রতিষ্ঠানের মাধ্যমে চিকিৎসাসেবা, গবেষণা ও মেডিকেল সোর্সিং পরিচালনা করে:",
    replayOrbit: "অরবিট ফ্লো পুনরায় দেখুন",
    parentHub: "প্যারেন্ট হাব",
    parentHubSub: "মেডটেক গবেষণা ও হেলথকেয়ার হাব",
    subDesc: {
      medtrust: "আন্তর্জাতিক রোগী সেবা ও চিকিৎসক প্রশিক্ষণ",
      advisory: "পেশাদার গবেষণা ও রেগুলেটরি পরামর্শ",
      jismt: "আন্তর্জাতিক পিয়ার-রিভিউড জার্নাল",
      great: "মেডিকেল পণ্য সোর্সিং ও আধুনিক সরঞ্জাম",
      edutrust: "আন্তর্জাতিক উচ্চশিক্ষা পরামর্শ কেন্দ্র",
    },
    wingsBadge: "স্কয়ার মেডটেকের বিশেষায়িত ক্লিনিক্যাল শাখা",
    wingsTitle: "রোগী ও চিকিৎসকদের জন্য দুটি বিশেষায়িত উইং",
    wingsSub:
      "স্কয়ার মেডট্রাস্ট রোগী ও চিকিৎসক-কেন্দ্রিক একটি ক্লিনিক্যাল প্রতিষ্ঠান হিসেবে দুটি প্রধান স্তম্ভে কাজ করে:",
    wing1Tag: "উইং ০১ • রোগী পরিচর্যা",
    wing1Title: "ইন্টারন্যাশনাল পেশেন্টস কেয়ার",
    wing1Bullets: [
      "সেকেন্ড মেডিকেল ওপিনিয়ন ও এমডিটি (MDT) বোর্ড রিভিউ",
      "অনলাইন বিশেষজ্ঞ পরামর্শ ও কাস্টমাইজড চিকিৎসা পরিকল্পনা",
      "চীনে সম্পূর্ণ হাসপাতাল রেফারেল ও চিকিৎসা সমন্বয়",
    ],
    wing1Btn: "পেশেন্ট কেয়ার দেখুন",
    wing2Tag: "উইং ০২ • মেডিকেল ফেলোশিপ",
    wing2Title: "ইন্টারন্যাশনাল ডক্টরস ট্রেনিং",
    wing2Bullets: [
      "চীনের শীর্ষ হাসপাতালে ক্লিনিক্যাল মেন্টরশিপ ও হাতে-কলমে প্রশিক্ষণ",
      "৩০টি মেডিকেল স্পেশালিটিতে ৬-ধাপের সুশৃঙ্খল প্রশিক্ষণ",
      "অংশগ্রহণকারী চিকিৎসকদের জন্য অফিশিয়াল সার্টিফিকেট প্রদান",
    ],
    wing2Btn: "ডক্টরস কেয়ার দেখুন",

    docCareBadge: "গ্লোবাল ফিজিশিয়ান ও রিসার্চ ইকোসিস্টেম",
    docCareTitle: "ইন্টারন্যাশনাল ডক্টরস কেয়ার",
    docCareSub:
      "চীনে হাতে-কলমে ক্লিনিক্যাল প্রশিক্ষণ, গবেষণা পরামর্শ, ওপেন-অ্যাক্সেস জার্নাল পাবলিকেশন এবং নির্ভরযোগ্য মেডিকেল সোর্সিংয়ের মাধ্যমে চিকিৎসক ও গবেষকদের পাশে স্কয়ার মেডটেক।",
    tabs: [
      { id: "A", code: "01", title: "ডক্টরস ট্রেনিং", sub: "স্কয়ার মেডট্রাস্ট" },
      { id: "B", code: "02", title: "রিসার্চ কনসাল্টিং", sub: "স্কয়ার অ্যাডভাইজরি" },
      { id: "C", code: "03", title: "রিসার্চ জার্নাল", sub: "www.jnlsmt.org" },
      { id: "D", code: "04", title: "প্রোডাক্ট সোর্সিং", sub: "গ্রেট স্কয়ার" },
    ],

    tabA: {
      tag: "স্কয়ার মেডট্রাস্ট ক্লিনিক্যাল ফেলোশিপ",
      heading: "ইন্টারন্যাশনাল ডক্টরস ট্রেনিং প্রোগ্রাম",
      desc: "স্কয়ার মেডট্রাস্ট চীনের শীর্ষস্থানীয় হাসপাতালগুলোতে সুশৃঙ্খল প্রশিক্ষণের মাধ্যমে চিকিৎসকদের ক্লিনিক্যাল জ্ঞান, বিশেষায়িত দক্ষতা এবং আন্তর্জাতিক চিকিৎসা অভিজ্ঞতা বৃদ্ধির সুযোগ প্রদান করে।",
      highlights: [
        "বেডসাইড ক্লিনিক্যাল প্র্যাকটিস ও বাস্তব রোগী পর্যবেক্ষণ",
        "চীনের অভিজ্ঞ বিশেষজ্ঞ চিকিৎসকদের সরাসরি মেন্টরশিপ",
        "আধুনিক হাসপাতাল পরিবেশ, সিমুলেশন ও গবেষণা অভিজ্ঞতা",
      ],
      stats: [
        { num: "৩০", label: "মেডিকেল স্পেশালিটি" },
        { num: "৬", label: "ধাপের আবেদন প্রক্রিয়া" },
        { num: "১", label: "সমাপনী সার্টিফিকেট" },
      ],
      durLabel: "প্রশিক্ষণের সময়কাল",
      durNote:
        "স্পেশালিটি ও ফরম্যাট অনুযায়ী সময়কাল স্বল্পমেয়াদী ক্লিনিক্যাল প্লেসমেন্ট থেকে শুরু করে দীর্ঘমেয়াদী ফেলোশিপ পর্যন্ত হতে পারে। পাথওয়ে যাচাইয়ের পর আপনার সময়সূচি চূড়ান্ত করা হয়।",
      durations: [
        { id: "1w", label: "১ সপ্তাহ", format: "ফোকাসড ওয়ার্ড অবজারভারশিপ ও ক্লিনিক্যাল এক্সপোজার" },
        { id: "2w", label: "২ সপ্তাহ", format: "নিবিড় স্পেশালিটি শ্যাডোয়িং ও কেস রিভিউ" },
        { id: "3w", label: "৩ সপ্তাহ", format: "অ্যাপ্লায়েড স্কিল ল্যাব ও টিচিং রাউন্ডস" },
        { id: "1m", label: "১ মাস", format: "স্বল্পমেয়াদী ক্লিনিক্যাল প্লেসমেন্ট ও সুপারভাইজড প্র্যাকটিস" },
        { id: "2m", label: "২ মাস", format: "ক্রস-ডিপার্টমেন্ট রোটেশন ও হাতে-কলমে প্রশিক্ষণ" },
        { id: "3m", label: "৩ মাস", format: "অ্যাডভান্সড স্পেশালিটি ইমারশন ও ক্লিনিক্যাল রিসার্চ" },
        { id: "6m", label: "৬ মাস", format: "দীর্ঘমেয়াদী ক্লিনিক্যাল অ্যাটাচমেন্ট ও সিমুলেশন ট্রেনিং" },
        { id: "1y", label: "১ বছর", format: "পূর্ণাঙ্গ ফেলোশিপ-স্টাইল ক্লিনিক্যাল প্রোগ্রাম" },
      ],
      pathwayTitle: "৬-ধাপে এনরোলমেন্ট থেকে সার্টিফিকেট অর্জন",
      steps: [
        { n: "01", t: "এনরোলমেন্ট শুরু", d: "শিক্ষাগত যোগ্যতা ও পছন্দের বিষয় জানান" },
        { n: "02", t: "যোগ্যতা যাচাই", d: "বিশেষজ্ঞ প্যানেল ডকুমেন্ট যাচাই করে" },
        { n: "03", t: "পাথওয়ে ম্যাচিং", d: "উপযুক্ত বিভাগ ও সময়কাল নির্ধারণ" },
        { n: "04", t: "সুপারভাইজড প্র্যাকটিস", d: "বিশেষজ্ঞের তত্ত্বাবধানে হাতে-কলমে শিক্ষা" },
        { n: "05", t: "অগ্রগতি মূল্যায়ন", d: "ক্লিনিক্যাল দক্ষতা ও অর্জন পরিমাপ" },
        { n: "06", t: "প্রোগ্রাম সমাপ্তি", d: "অফিশিয়াল সমাপনী সার্টিফিকেট প্রদান" },
      ],
      discTitle: "৩০টি ক্লিনিক্যাল ডিসিপ্লিন",
      disciplines: [
        "কার্ডিওলজি",
        "রেসপিরেটরি",
        "এন্ডোক্রাইন",
        "আই সার্জারি",
        "ইয়ার সার্জারি",
        "ডেন্টাল সার্জারি",
        "অনকোলজি",
        "হেমাটোলজি",
        "নিউরোলজি",
        "অর্থোপেডিকস",
        "গ্যাস্ট্রোএন্টারোলজি",
        "ট্র্যাডিশনাল চাইনিজ মেডিসিন",
        "নেফ্রোলজি",
        "ইউরোলজি",
        "জেনারেল সার্জারি",
        "ইন্টারনাল মেডিসিন",
        "পেডিয়াট্রিকস",
        "গাইনোকোলজি",
        "জেরিয়াট্রিকস",
        "ক্রিটিক্যাল কেয়ার",
        "রিহ্যাবিলিটেশন",
        "রেডিওলজি",
        "নিউক্লিয়ার মেডিসিন",
        "রেডিওথেরাপি",
        "ইমার্জেন্সি মেডিসিন",
        "স্টেম সেল থেরাপি",
        "মেডিসিনে এআই (AI)",
        "ইনফেকশাস ডিজিজ",
        "ডার্মাটোলজি",
        "সাইকিয়াট্রি",
      ],
      ctaPrimary: "ডক্টরস ট্রেনিংয়ে আবেদন করুন",
    },

    tabB: {
      tag: "স্কয়ার অ্যাডভাইজরি ও সিআরও সলিউশনস",
      heading: "রিসার্চ কনসাল্টিং সার্ভিসেস",
      desc: "গবেষক, বিশ্ববিদ্যালয়ের স্কলার, ফ্যাকাল্টি সদস্য, স্নাতকোত্তর শিক্ষার্থী এবং স্বাস্থ্যসেবা পেশাজীবীদের জন্য উচ্চমানের ক্লিনিক্যাল রিসার্চ কনসাল্টিং সেবা—যেখানে আপনার বৈজ্ঞানিক কাজের সম্পূর্ণ মালিকানা আপনারই থাকবে।",
      pillars: [
        "EU MDR, FDA ও NMPA রেগুলেটরি কৌশল",
        "ক্লিনিক্যাল ট্রায়াল, CRO ও PMCF সহায়তা",
        "সুশৃঙ্খল ক্লিনিক্যাল ডেটা ম্যানেজমেন্ট",
      ],
      items: [
        { title: "রিসার্চ মেন্টরশিপ প্রোগ্রাম", sub: "গবেষণার ধারণা থেকে ক্লিনিক্যাল বাস্তবায়ন পর্যন্ত ১:১ গাইডলাইন" },
        { title: "ম্যানুস্ক্রিপ্ট রাইটিং অ্যাসিস্ট্যান্স", sub: "বৈজ্ঞানিক কাঠামো, একাডেমিক এডিটিং ও জার্নাল প্রস্তুতি" },
        { title: "রিসার্চ প্রোটোকল ডেভেলপমেন্ট", sub: "নির্ভুল স্টাডি ডিজাইন, ইনক্লুশন ক্রাইটেরিয়া ও ক্লিনিক্যাল এন্ডপয়েন্ট" },
        { title: "স্ট্যাটিস্টিক্যাল অ্যানালাইসিস সাপোর্ট", sub: "বায়োস্ট্যাটিস্টিকস, স্যাম্পল সাইজ ও ডেটা মডেলিং" },
        { title: "প্র্যাকটিক্যাল ক্লিনিক্যাল ইমপ্লিমেন্টেশন গাইডেন্স", sub: "বাস্তব হাসপাতালের কার্যক্রমে রিসার্চ প্রোটোকল প্রয়োগ" },
        { title: "লিটারেচার রিভিউ ও মেটা-অ্যানালাইসিস সাপোর্ট", sub: "PRISMA-সম্মত সিস্টেমেটিক রিভিউ ও প্রমাণ বিশ্লেষণ" },
        { title: "এথিকস ও রেগুলেটরি গাইডেন্স", sub: "IRB/এথিকস কমিটি ডসিয়ার ও বৈশ্বিক কমপ্লায়েন্স" },
        { title: "গ্র্যান্ট ও থিসিস সাপোর্ট", sub: "একাডেমিক থিসিস ও গবেষণা অনুদানের প্রপোজাল তৈরি" },
        { title: "রেগুলেটরি স্ট্র্যাটেজি ও নেভিগেশন", sub: "QMS, টেকনিক্যাল ডকুমেন্টেশন ও EU MDR / FDA / NMPA অনুমোদন" },
        { title: "বাজেটিং ও রিসোর্স প্ল্যানিং ফর স্টাডিজ", sub: "গবেষণার সঠিক ব্যয় প্রাক্কলন ও রিসোর্স পরিকল্পনা" },
      ],
      ctaPrimary: "রিসার্চ অ্যাডভাইজরি টিমের সাথে কথা বলুন",
    },

    tabC: {
      tag: "ওপেন-অ্যাক্সেস পিয়ার-রিভিউড জার্নাল (ISSN 2789-1234)",
      heading: "জার্নাল অফ ইন্টারন্যাশনাল স্কয়ার মেডটেক (JISMT)",
      desc: "চিকিৎসা বিজ্ঞান, বায়োমেডিকেল ইঞ্জিনিয়ারিং এবং স্বাস্থ্যসেবা উদ্ভাবনের জ্ঞান ছড়িয়ে দেওয়ার জন্য একটি মাল্টিডিসিপ্লিনারি, ডাবল-ব্লাইন্ড পিয়ার-রিভিউড ওপেন-অ্যাক্সেস জার্নাল—গড়ে ১৪ দিনের মধ্যে রিভিউ সম্পন্ন হয়।",
      badges: [
        "ISSN 2789-1234",
        "ডাবল-ব্লাইন্ড পিয়ার রিভিউ",
        "গড়ে ১৪ দিনে রিভিউ",
        "১০০% ওপেন অ্যাক্সেস",
      ],
      pubTitle: "পাবলিকেশন সুযোগসমূহ",
      items: [
        { title: "অরিজিনাল রিসার্চ আর্টিকেল", sub: "মৌলিক ক্লিনিক্যাল, বায়োমেডিকেল ও ট্রান্সলেশনাল গবেষণা" },
        { title: "ক্লিনিক্যাল স্টাডিজ", sub: "পর্যবেক্ষণমূলক ট্রায়াল, সার্জিক্যাল ফলাফল ও রোগী কোহর্ট" },
        { title: "কেস রিপোর্টস", sub: "নতুন রোগ নির্ণয় পদ্ধতি ও বিরল ক্লিনিক্যাল কেস" },
        { title: "রিভিউ আর্টিকেলস", sub: "ন্যারেটিভ, স্কোপিং, সিস্টেমেটিক রিভিউ ও মেটা-অ্যানালাইসিস" },
        { title: "মেডিকেল টেকনোলজি রিসার্চ", sub: "বায়োসেন্সর, মেডিকেল ইমেজিং, রোবোটিক্স ও এআই ডায়াগনস্টিকস" },
        { title: "হেলথকেয়ার ইনোভেশন পেপারস", sub: "ক্লিনিক্যাল প্রোটোকল, ডিজিটাল হেলথ ও হাসপাতাল সিস্টেম" },
      ],
      ctaPrimary: "আমাদের জার্নাল ভিজিট করুন (www.jnlsmt.org)",
      ctaSecondary: "ম্যানুস্ক্রিপ্ট জমা দিতে যোগাযোগ করুন",
    },

    tabD: {
      tag: "গ্রেট স্কয়ার গ্লোবাল মেডিকেল সাপ্লাই",
      heading: "মেডিকেল প্রোডাক্ট সোর্সিং সার্ভিস",
      desc: "স্কয়ার মেডটেক বিশ্বস্ত আন্তর্জাতিক নেটওয়ার্কের মাধ্যমে চিকিৎসক, হাসপাতাল এবং স্বাস্থ্যসেবা প্রতিষ্ঠানগুলোকে নির্ভরযোগ্য ও মানসম্মত মেডিকেল পণ্য ও প্রযুক্তি সংগ্রহে সহায়তা করে।",
      items: [
        { title: "মেডিকেল ডিভাইস", sub: "সার্টিফাইড ইন্টারভেনশনাল, সার্জিক্যাল ও বিশেষায়িত ডিভাইস" },
        { title: "ডায়াগনস্টিক ইকুইপমেন্ট", sub: "আল্ট্রাসাউন্ড, ইমেজিং, পয়েন্ট-অফ-কেয়ার ও অ্যানালাইটিক্যাল সিস্টেম" },
        { title: "হসপিটাল ইকুইপমেন্ট", sub: "আইসিইউ, অপারেশন থিয়েটার, ওয়ার্ড ও রিহ্যাবিলিটেশন সরঞ্জাম" },
        { title: "হেলথকেয়ার কনজিউমেবলস", sub: "জীবাণুমুক্ত ক্লিনিক্যাল ডিসপোজেবল, সার্জিক্যাল সাপ্লাই ও পিপিই" },
        { title: "রিসার্চ ও ল্যাবরেটরি প্রোডাক্টস", sub: "বায়োমেডিকেল ল্যাব যন্ত্রপাতি, রিএজেন্ট ও টেস্টিং কিট" },
        { title: "ইনোভেটিভ মেডিকেল টেকনোলজিস", sub: "আধুনিক স্মার্ট হেলথ মনিটর ও এআই-ভিত্তিক ক্লিনিক্যাল টুলস" },
      ],
      ctaPrimary: "মেডিকেল সোর্সিং কোটেশন নিন",
    },

    footerAbout:
      "চীন ও বাংলাদেশের মধ্যে আধুনিক মেডিকেল প্রযুক্তি, ক্লিনিক্যাল গবেষণা এবং নির্ভরযোগ্য আন্তর্জাতিক চিকিৎসাসেবায় অগ্রণী প্রতিষ্ঠান।",
    footerOffices: "আমাদের অফিসসমূহ",
    chinaLabel: "চীন অফিস:",
    chinaAddr:
      "৪৩৬, বিল্ডিং ডি, নং ৪৮ গাওফু সেন্টার, গংহে ইন্ডাস্ট্রিয়াল রোড, বাওআন, শেনজেন, গুয়াংডং, চীন। জিপ কোড: ৫১৮০০০।",
    dhakaLabel: "ঢাকা অফিস:",
    dhakaAddr:
      "রুম নং: ৪, লেভেল ১১, মেডোনা টাওয়ার, ২৮ মহাখালী বা/এ, ঢাকা, বাংলাদেশ, পোস্টাল কোড: ১২১৩।",
    footerWebsites: "অফিশিয়াল ওয়েবসাইটসমূহ",
    footerReady: "আপনি কি শুরু করতে প্রস্তুত ?",
    footerReadySub:
      "মেডিকেল কেস মূল্যায়ন, হাসপাতাল রেফারেল বা চিকিৎসক প্রশিক্ষণের তথ্যের জন্য সরাসরি যোগাযোগ করুন:",
    emailPlaceholder: "ইমেইল বা প্রশ্ন লিখুন",
    contactBtn: "যোগাযোগ করুন",
    copyright: "কপিরাইট © স্কয়ার মেডটেক | সর্বস্বত্ব সংরক্ষিত",
    waSupport: "সরাসরি হোয়াটসঅ্যাপ সাপোর্ট",
  },

  ZH: {
    nav: {
      home: "首页",
      about: "关于我们",
      services: "医疗服务",
      treatments: "特色诊疗",
      stories: "患者案例",
      partners: "合作伙伴",
      blogs: "医学资讯",
    },
    heroTitle: "推动医疗科技创新，赋能全球卓越临床诊疗",
    heroSub:
      "汇聚多学科临床专家、生物医学工程师与顶尖医疗机构，提供值得信赖的国际患者诊疗与医学研究服务。",
    teamBadge: "多学科专业团队",
    teamTitle: "临床医学与工程研发基石",
    teamIntro:
      "SQUARE MEDTECH 由经验丰富的临床医疗专家与生物医学工程师共同组建，致力于推动实用型医疗科技研发与高水平临床诊疗：",
    teamClosing:
      "我们的团队融合了临床研究、医疗法规事务、医学数据管理及一线临床诊疗经验，持续专注于医疗创新与实际临床解决方案。",
    specialties: [
      [
        "心血管内科",
        "医学超声诊断科",
        "口腔医学科",
      ],
      [
        "骨外科手术专科",
        "全科临床医师团队",
        "生物医学工程专家",
      ],
    ],
    ecoBadge: "医疗生态系统",
    ecoTitle: "多学科综合医疗生态系统",
    ecoSub:
      "SQUARE MEDTECH 通过旗下五大专业子公司提供全方位的临床诊疗、医学研究与医疗供应链服务：",
    replayOrbit: "重播生态动画",
    parentHub: "核心总部",
    parentHubSub: "医疗科技研发与临床中心",
    subDesc: {
      medtrust: "国际患者医疗护理与国际医师培训",
      advisory: "专业医学研发、临床试验与法规咨询",
      jismt: "国际同行评审医学期刊",
      great: "医疗器械采购与认证医疗产品供应",
      edutrust: "国际医学教育咨询与学术深造通道",
    },
    wingsBadge: "SQUARE MEDTECH 旗下核心临床机构",
    wingsTitle: "面向国际患者与医生的两大核心板块",
    wingsSub:
      "SQUARE MEDTRUST 作为以患者与医生为核心的临床机构，专注于以下两大核心业务支柱：",
    wing1Tag: "板块 01 • 国际患者诊疗",
    wing1Title: "国际患者医疗护理",
    wing1Bullets: [
      "国际第二诊疗意见与多学科专家组 (MDT) 会诊",
      "中外专家远程视频会诊与个性化治疗方案定制",
      "赴华就医全流程医院转诊与临床陪护协调",
    ],
    wing1Btn: "查看患者护理",
    wing2Tag: "板块 02 • 国际医学进修",
    wing2Title: "国际医生临床培训",
    wing2Bullets: [
      "中国顶尖医院临床导师带教与一线病房实践",
      "覆盖30个临床专科，配备标准化6步申请流程",
      "完成进修后颁发官方临床培训结业证书",
    ],
    wing2Btn: "查看国际医生服务",

    docCareBadge: "全球医师培训与科研生态体系",
    docCareTitle: "国际医生与科研支持服务",
    docCareSub:
      "通过中国顶尖医院临床进修、专业临床科研咨询、国际开放获取期刊出版及认证医疗器械采购，全面赋能全球医生与医疗机构。",
    tabs: [
      { id: "A", code: "01", title: "国际医生培训", sub: "Square MedTrust" },
      { id: "B", code: "02", title: "临床科研咨询", sub: "Square Advisory" },
      { id: "C", code: "03", title: "国际学术期刊", sub: "www.jnlsmt.org" },
      { id: "D", code: "04", title: "医疗产品采购", sub: "Great Square" },
    ],

    tabA: {
      tag: "SQUARE MEDTRUST 国际临床进修项目",
      heading: "国际医生临床培训项目",
      desc: "Square MedTrust 推出国际医生临床培训项目，通过在中国顶尖医院的系统化临床进修，全面提升医生的临床专业技能与国际化诊疗视野。",
      highlights: [
        "床旁临床实践与真实医院病例观摩",
        "中国资深临床专家一对一带教指导",
        "现代化诊疗环境、模拟实训与科研实践",
      ],
      stats: [
        { num: "30", label: "覆盖临床专科" },
        { num: "6", label: "步标准化申请流程" },
        { num: "1", label: "官方结业认证证书" },
      ],
      durLabel: "灵活培训时长",
      durNote:
        "培训时长根据所选专科与培养形式灵活安排，涵盖短期临床见习至长期专科进修项目。路径审核通过后即为您确定专属日程。",
      durations: [
        { id: "1w", label: "1 周", format: "专科病房见习与临床观摩交流" },
        { id: "2w", label: "2 周", format: "深度专科跟诊与真实病例研讨" },
        { id: "3w", label: "3 周", format: "临床技能实训室与教学查房" },
        { id: "1m", label: "1 个月", format: "短期临床轮转与导师指导实践" },
        { id: "2m", label: "2 个月", format: "跨科室联合轮转与实操技能训练" },
        { id: "3m", label: "3 个月", format: "高级专科沉浸式进修与临床研究" },
        { id: "6m", label: "6 个月", format: "深度临床挂职研修与模拟手术实训" },
        { id: "1y", label: "1 年", format: "完整专科医师研修（Fellowship）项目" },
      ],
      pathwayTitle: "从申请入学到获得证书的6大阶段",
      steps: [
        { n: "01", t: "启动报名", d: "提交个人背景、意向专科及进修目标" },
        { n: "02", t: "资质审核", d: "专家评审团核验医学资质与临床履历" },
        { n: "03", t: "路径匹配", d: "精准匹配接收医院、科室与培训周期" },
        { n: "04", t: "导师带教实践", d: "在资深专科医师指导下开展临床实践" },
        { n: "05", t: "阶段考核评估", d: "系统评估临床技能掌握与学习成果" },
        { n: "06", t: "结业授证", d: "正式颁发官方临床培训结业证书" },
      ],
      discTitle: "覆盖 30 个临床医学专科领域",
      disciplines: [
        "心血管内科",
        "呼吸内科",
        "内分泌科",
        "眼科手术",
        "耳科手术",
        "口腔颌面外科",
        "肿瘤科",
        "血液科",
        "神经内科",
        "骨外科",
        "消化内科",
        "中医科",
        "肾脏内科",
        "泌尿外科",
        "普通外科",
        "大内科",
        "儿科",
        "妇产科",
        "老年医学科",
        "重症医学科 (ICU)",
        "康复医学科",
        "医学影像科",
        "核医学科",
        "放射治疗科",
        "急诊医学科",
        "干细胞治疗",
        "人工智能医学 (AI)",
        "感染性疾病科",
        "皮肤科",
        "精神心理科",
      ],
      ctaPrimary: "立即申请医生培训",
    },

    tabB: {
      tag: "SQUARE ADVISORY 临床科研与法规咨询",
      heading: "临床科研咨询服务",
      desc: "为临床研究人员、高校学者、教职人员、研究生及医疗专业人士提供高价值科研咨询与导师辅导，助您高效推进临床研究，同时完全保留科研成果的独立知识产权。",
      pillars: [
        "EU MDR、FDA 与 NMPA 全球法规路径",
        "临床试验、CRO 与上市后随访 (PMCF)",
        "规范化临床数据管理与统计分析",
      ],
      items: [
        { title: "科研导师辅导计划", sub: "从课题选题到临床实施的一对一全程学术指导" },
        { title: "学术论文撰写支持", sub: "论文结构优化、专业学术润色与期刊投稿准备" },
        { title: "研究方案设计开发", sub: "严谨的试验设计、纳排标准与临床终点制定" },
        { title: "生物统计学分析支持", sub: "样本量估算、统计建模与临床试验数据分析" },
        { title: "临床实践落地指导", sub: "将科研方案高效转化为医院实际临床工作流" },
        { title: "文献综述与荟萃分析 (Meta-Analysis)", sub: "符合 PRISMA 标准的系统评价与证据整合" },
        { title: "医学伦理与法规指导", sub: "伦理委员会 (IRB) 申报材料与国际合规审查" },
        { title: "科研基金与学位论文支持", sub: "硕博学位论文框架梳理与科研基金标书辅导" },
        { title: "医疗器械与药物法规策略", sub: "质量体系 (QMS)、技术文档及 EU MDR/FDA/NMPA 注册" },
        { title: "研究预算与资源规划", sub: "精准临床试验预算评估与多中心资源配置" },
      ],
      ctaPrimary: "咨询科研顾问团队",
    },

    tabC: {
      tag: "国际开放获取同行评审期刊 (ISSN 2789-1234)",
      heading: "国际广场医疗科技期刊 (JISMT)",
      desc: "致力于推动医学科学、生物医学工程与医疗健康创新交叉融合的多学科双盲同行评审开放获取期刊，平均审稿周期仅需 14 天。",
      badges: [
        "ISSN 2789-1234",
        "双盲同行评审",
        "平均 14 天快速审稿",
        "100% 开放获取",
      ],
      pubTitle: "征稿与发表栏目",
      items: [
        { title: "原创研究论文 (Original Research)", sub: "具有创新性的临床医学、生物医学及转化研究" },
        { title: "临床研究报告 (Clinical Studies)", sub: "临床观察性试验、外科疗效评估与患者队列研究" },
        { title: "临床病例报告 (Case Reports)", sub: "具有启发意义的新型诊断发现与罕见病例分析" },
        { title: "综述类文章 (Review Articles)", sub: "叙述性综述、系统评价与临床荟萃分析" },
        { title: "医疗技术研究 (MedTech Research)", sub: "生物传感器、医学影像、手术机器人与 AI 诊断" },
        { title: "医疗创新论文 (Healthcare Innovation)", sub: "前沿临床诊疗规范、远程医疗与智慧医院系统" },
      ],
      ctaPrimary: "点击访问期刊官网 (www.jnlsmt.org)",
      ctaSecondary: "咨询论文投稿事宜",
    },

    tabD: {
      tag: "GREAT SQUARE 全球医疗供应链服务",
      heading: "医疗产品与器械采购服务",
      desc: "Square MedTech 依托值得信赖的国际医疗供应链网络，协助医生、医院及医疗机构高效采购合规、可靠的医疗器械与创新医疗科技产品。",
      items: [
        { title: "临床医疗器械", sub: "认证介入治疗器械、外科手术器械及专科设备" },
        { title: "医学诊断设备", sub: "超声诊断系统、医学影像设备及床旁快速检测仪" },
        { title: "医院基础设施设备", sub: "重症监护 (ICU)、手术室、病房及康复中心设备" },
        { title: "医用耗材与防护用品", sub: "无菌临床一次性耗材、外科耗材及医用防护装备" },
        { title: "科研与实验室产品", sub: "生物医学实验室仪器、检测试剂及科研耗材" },
        { title: "创新医疗科技产品", sub: "新一代智能健康监测设备与 AI 辅助临床诊疗工具" },
      ],
      ctaPrimary: "获取医疗产品采购报价",
    },

    footerAbout:
      "致力于推动中孟及国际间的医疗科技创新、临床医学研究与值得信赖的国际患者诊疗服务。",
    footerOffices: "办公地址",
    chinaLabel: "中国总部:",
    chinaAddr:
      "中国广东省深圳市宝安区西乡街道共和工业路48号高服中心D栋436室，邮编：518000。",
    dhakaLabel: "达卡办事处:",
    dhakaAddr:
      "孟加拉国达卡市 Mohakhali 商业区 28 号 Medona Tower 11楼 4室，邮编：1213。",
    footerWebsites: "官方网站",
    footerReady: "准备好开启合作或咨询了吗？",
    footerReadySub:
      "如需病例评估、医院转诊或国际医生培训咨询，请直接联系我们的团队：",
    emailPlaceholder: "输入邮箱或咨询内容",
    contactBtn: "联系我们",
    copyright: "版权所有 © Square Med Tech | 保留所有权利",
    waSupport: "WhatsApp 在线支持",
  },

  ID: {
    nav: {
      home: "Beranda",
      about: "Tentang Kami",
      services: "Layanan",
      treatments: "Perawatan",
      stories: "Kisah Pasien",
      partners: "Mitra",
      blogs: "Blog",
    },
    heroTitle: "Memajukan Inovasi Medis & Keunggulan Layanan Kesehatan Global",
    heroSub:
      "Menyatukan dokter spesialis multidisiplin, insinyur biomedis, dan rumah sakit terkemuka untuk perawatan pasien yang terpercaya.",
    teamBadge: "TIM MULTIDISIPLIN KAMI",
    teamTitle: "Fondasi Klinis & Rekayasa Medis",
    teamIntro:
      "SQUARE MEDTECH dibangun oleh tim tenaga medis terlatih dan insinyur biomedis yang bekerja sama untuk memajukan inovasi MedTech dan perawatan klinis:",
    teamClosing:
      "Bersama-sama, tim kami memadukan pengalaman dalam penelitian klinis, regulasi medis, manajemen data kesehatan, dan perawatan pasien langsung.",
    specialties: [
      [
        "Kedokteran Kardiovaskular",
        "Ultrasonografi Medis",
        "Kedokteran Gigi",
      ],
      [
        "Bedah Ortopedi",
        "Dokter Praktik Umum",
        "Profesional Rekayasa Medis",
      ],
    ],
    ecoBadge: "EKOSISTEM MEDIS",
    ecoTitle: "Ekosistem Medis Multidisiplin",
    ecoSub:
      "SQUARE MEDTECH menghadirkan layanan kesehatan, penelitian, dan pengadaan alat medis melalui lima anak perusahaan khusus:",
    replayOrbit: "Putar Ulang Alur",
    parentHub: "Pusat Induk",
    parentHubSub: "Pusat Riset MedTech & Kesehatan",
    subDesc: {
      medtrust: "Perawatan Pasien Internasional & Pelatihan Dokter",
      advisory: "Konsultasi R&D Profesional & Regulasi Medis",
      jismt: "Jurnal Ilmiah Internasional Peer-Reviewed",
      great: "Pengadaan Produk Medis & Peralatan Tersertifikasi",
      edutrust: "Konsultasi Pendidikan Internasional",
    },
    wingsBadge: "ANAK PERUSAHAAN KLINIS SQUARE MEDTECH",
    wingsTitle: "Dua Pilar Khusus untuk Pasien & Dokter",
    wingsSub:
      "SQUARE MEDTRUST beroperasi sebagai unit klinis yang berfokus pada pasien dan dokter melalui dua pilar utama:",
    wing1Tag: "Pilar 01 • Perawatan Pasien",
    wing1Title: "Perawatan Pasien Internasional",
    wing1Bullets: [
      "Opini Medis Kedua & Tinjauan Dewan Dokter Multidisiplin (MDT)",
      "Konsultasi Dokter Online & Kustomisasi Rencana Perawatan",
      "Rujukan Rumah Sakit & Koordinasi Perawatan Lengkap di Tiongkok",
    ],
    wing1Btn: "Lihat Perawatan Pasien",
    wing2Tag: "Pilar 02 • Pelatihan Medis",
    wing2Title: "Pelatihan Dokter Internasional",
    wing2Bullets: [
      "Pendampingan Klinis & Praktik Langsung di Rumah Sakit Tiongkok",
      "30 Spesialisasi Medis dengan 6 Langkah Pendaftaran Terstruktur",
      "Sertifikat Penyelesaian Resmi untuk Dokter Peserta",
    ],
    wing2Btn: "Lihat Layanan Dokter",

    docCareBadge: "EKOSISTEM DOKTER & RISET GLOBAL",
    docCareTitle: "International Doctors Care",
    docCareSub:
      "Mendukung dokter, peneliti klinis, dan institusi kesehatan melalui pelatihan klinis langsung di Tiongkok, konsultasi riset, publikasi jurnal open-access, dan pengadaan alat medis.",
    tabs: [
      { id: "A", code: "01", title: "Pelatihan Dokter", sub: "Square MedTrust" },
      { id: "B", code: "02", title: "Konsultasi Riset", sub: "Square Advisory" },
      { id: "C", code: "03", title: "Jurnal Riset", sub: "www.jnlsmt.org" },
      { id: "D", code: "04", title: "Pengadaan Produk", sub: "Great Square" },
    ],

    tabA: {
      tag: "PROGRAM FELLOWSHIP KLINIS SQUARE MEDTRUST",
      heading: "Program Pelatihan Dokter Internasional",
      desc: "Square MedTrust menawarkan Program Pelatihan Dokter Internasional yang dirancang untuk meningkatkan pengetahuan klinis, keterampilan spesialisasi, dan pengalaman medis internasional di rumah sakit terkemuka Tiongkok.",
      highlights: [
        "Praktik Klinis Langsung & Studi Kasus Rumah Sakit Nyata",
        "Bimbingan 1-on-1 oleh Dokter Spesialis Berpengalaman di Tiongkok",
        "Lingkungan Perawatan Modern, Simulasi & Paparan Riset",
      ],
      stats: [
        { num: "30", label: "Bidang Spesialisasi" },
        { num: "6", label: "Langkah Pendaftaran" },
        { num: "1", label: "Sertifikat Resmi" },
      ],
      durLabel: "Durasi Pelatihan Fleksibel",
      durNote:
        "Durasi bervariasi sesuai spesialisasi dan format—mulai dari penempatan klinis singkat hingga program bergaya fellowship. Setelah jalur diverifikasi, jadwal Anda segera ditetapkan.",
      durations: [
        { id: "1w", label: "1 Minggu", format: "Observasi Bangsal Terfokus & Paparan Klinis" },
        { id: "2w", label: "2 Minggu", format: "Pendampingan Spesialis Intensif & Tinjauan Kasus" },
        { id: "3w", label: "3 Minggu", format: "Lab Keterampilan Terapan & Ronde Pengajaran" },
        { id: "1m", label: "1 Bulan", format: "Penempatan Klinis Singkat & Praktik Terawasi" },
        { id: "2m", label: "2 Bulan", format: "Rotasi Lintas Departemen & Pelatihan Langsung" },
        { id: "3m", label: "3 Bulan", format: "Pendalaman Spesialisasi & Riset Klinis" },
        { id: "6m", label: "6 Bulan", format: "Program Klinis Lanjutan & Pelatihan Simulasi" },
        { id: "1y", label: "1 Tahun", format: "Program Klinis Komprehensif Bergaya Fellowship" },
      ],
      pathwayTitle: "6 Tahap Pendaftaran Hingga Penerimaan Sertifikat",
      steps: [
        { n: "01", t: "Mulai Pendaftaran", d: "Jelaskan latar belakang, minat & tujuan" },
        { n: "02", t: "Penilaian Kredensial", d: "Panel memverifikasi kredensial klinis" },
        { n: "03", t: "Pencocokan Jalur", d: "Penempatan departemen & durasi sesuai" },
        { n: "04", t: "Praktik Terawasi", d: "Pengalaman langsung di bawah spesialis" },
        { n: "05", t: "Evaluasi Kemajuan", d: "Pengukuran capaian pembelajaran klinis" },
        { n: "06", t: "Penyelesaian Program", d: "Penerbitan sertifikat penyelesaian resmi" },
      ],
      discTitle: "30 Disiplin Ilmu Klinis Tersedia",
      disciplines: [
        "Kardiologi",
        "Respirasi",
        "Endokrinologi",
        "Bedah Mata",
        "Bedah Telinga",
        "Bedah Gigi",
        "Onkologi",
        "Hematologi",
        "Neurologi",
        "Ortopedi",
        "Gastroenterologi",
        "Pengobatan Tradisional Tiongkok",
        "Nefrologi",
        "Urologi",
        "Bedah Umum",
        "Penyakit Dalam",
        "Pediatri",
        "Ginekologi",
        "Geriatri",
        "Perawatan Kritis (ICU)",
        "Rehabilitasi Medik",
        "Radiologi",
        "Kedokteran Nuklir",
        "Radioterapi",
        "Kedokteran Darurat",
        "Terapi Sel Punca",
        "AI dalam Kedokteran",
        "Penyakit Menular",
        "Dermatologi",
        "Psikiatri",
      ],
      ctaPrimary: "Daftar Pelatihan Dokter",
    },

    tabB: {
      tag: "LAYANAN KONSULTASI RISET & CRO SQUARE ADVISORY",
      heading: "Layanan Konsultasi Riset",
      desc: "Kami menyediakan layanan konsultasi klinis bernilai tinggi bagi peneliti, akademisi, dosen, mahasiswa pascasarjana, dan tenaga kesehatan—dengan tetap menjaga kepemilikan penuh atas karya ilmiah Anda.",
      pillars: [
        "Strategi Regulasi EU MDR, FDA & NMPA",
        "Uji Klinis, CRO & Solusi PMCF",
        "Manajemen & Analisis Data Klinis",
      ],
      items: [
        { title: "Program Mentorship Riset", sub: "Pendampingan 1-on-1 dari ide studi hingga pelaksanaan klinis" },
        { title: "Bantuan Penulisan Manuskrip", sub: "Penyusunan struktur ilmiah, penyuntingan & kesiapan jurnal" },
        { title: "Pengembangan Protokol Riset", sub: "Desain studi ketat, kriteria inklusi & titik akhir klinis" },
        { title: "Dukungan Analisis Statistik", sub: "Biostatistik, perhitungan ukuran sampel & pemodelan data" },
        { title: "Panduan Implementasi Klinis Praktis", sub: "Menerapkan protokol riset ke dalam alur kerja rumah sakit" },
        { title: "Tinjauan Literatur & Meta-Analisis", sub: "Sintesis bukti sistematis & tinjauan sesuai standar PRISMA" },
        { title: "Panduan Etika & Regulasi", sub: "Dokumen komite etik (IRB) & kepatuhan standar global" },
        { title: "Dukungan Hibah & Tesis", sub: "Penyusunan proposal untuk tesis akademik & pendanaan riset" },
        { title: "Strategi & Navigasi Regulasi", sub: "QMS, dokumentasi teknis & jalur EU MDR / FDA / NMPA" },
        { title: "Penganggaran & Perencanaan Sumber Daya", sub: "Estimasi biaya uji klinis & alokasi sumber daya studi" },
      ],
      ctaPrimary: "Konsultasi dengan Tim Riset",
    },

    tabC: {
      tag: "JURNAL PEER-REVIEWED OPEN-ACCESS (ISSN 2789-1234)",
      heading: "Journal of International Square MedTech (JISMT)",
      desc: "Platform multidisiplin open-access dengan tinjauan sejawat (double-blind peer review) yang memajukan ilmu kedokteran, rekayasa biomedis, dan inovasi kesehatan—dengan rata-rata waktu tinjauan 14 hari.",
      badges: [
        "ISSN 2789-1234",
        "Double-Blind Peer Review",
        "Rata-rata Tinjauan 14 Hari",
        "100% Open Access",
      ],
      pubTitle: "Peluang Publikasi Ilmiah",
      items: [
        { title: "Artikel Riset Orisinal", sub: "Studi empiris klinis, biomedis & penelitian translasional" },
        { title: "Studi Klinis", sub: "Uji observasional, hasil bedah & studi kohort pasien" },
        { title: "Laporan Kasus (Case Reports)", sub: "Temuan diagnostik baru & wawasan terapeutik langka" },
        { title: "Artikel Tinjauan (Review Articles)", sub: "Tinjauan naratif, sistematis & meta-analisis klinis" },
        { title: "Riset Teknologi Medis", sub: "Biosensor, pencitraan medis, robotika & diagnostik AI" },
        { title: "Makalah Inovasi Kesehatan", sub: "Protokol klinis, kesehatan digital & sistem rumah sakit" },
      ],
      ctaPrimary: "Klik untuk Mengunjungi Jurnal (www.jnlsmt.org)",
      ctaSecondary: "Info Pengiriman Manuskrip",
    },

    tabD: {
      tag: "LAYANAN PENGADAAN MEDIS GLOBAL GREAT SQUARE",
      heading: "Layanan Pengadaan Produk Medis",
      desc: "Square MedTech membantu dokter, rumah sakit, dan institusi layanan kesehatan dalam pengadaan produk medis dan teknologi kesehatan yang andal melalui jaringan internasional terpercaya.",
      items: [
        { title: "Perangkat Medis (Medical Devices)", sub: "Perangkat intervensi, bedah & klinis tersertifikasi" },
        { title: "Peralatan Diagnostik", sub: "Sistem ultrasonografi, pencitraan & diagnostik laboratorium" },
        { title: "Peralatan Rumah Sakit", sub: "Infrastruktur ICU, ruang operasi, bangsal & rehabilitasi" },
        { title: "Bahan Habis Pakai Medis", sub: "Perlengkapan klinis sekali pakai steril, bedah & APD" },
        { title: "Produk Riset & Laboratorium", sub: "Instrumen lab biomedis, reagen & perangkat pengujian" },
        { title: "Teknologi Medis Inovatif", sub: "Monitor kesehatan pintar generasi baru & alat klinis AI" },
      ],
      ctaPrimary: "Minta Penawaran Pengadaan Medis",
    },

    footerAbout:
      "Memajukan teknologi medis, penelitian klinis, dan perawatan pasien internasional terpercaya antara Tiongkok dan Bangladesh.",
    footerOffices: "Kantor Kami",
    chinaLabel: "Tiongkok:",
    chinaAddr:
      "436, Gedung D, No. 48 Gaofu Center, Gonghe Industrial Road, Bao'an, Shenzhen, Guangdong, Tiongkok. Kode Pos: 518000.",
    dhakaLabel: "Dhaka:",
    dhakaAddr:
      "Ruang No: 4, Lantai 11, Medona Tower, 28 Mohakhali C/A, Dhaka, Bangladesh, Kode Pos: 1213.",
    footerWebsites: "Situs Web Resmi",
    footerReady: "Apakah Anda Siap Memulai ?",
    footerReadySub:
      "Untuk evaluasi kasus medis, rujukan rumah sakit, atau pertanyaan pelatihan dokter, hubungi tim kami:",
    emailPlaceholder: "Masukkan Email atau Pertanyaan",
    contactBtn: "Hubungi Kami",
    copyright: "Hak Cipta © Square Med Tech | Hak Cipta Dilindungi",
    waSupport: "Dukungan Langsung WhatsApp",
  },

  HI: {
    nav: {
      home: "होम",
      about: "हमारे बारे में",
      services: "सेवाएं",
      treatments: "उपचार",
      stories: "रोगी अनुभव",
      partners: "भागीदार",
      blogs: "ब्लॉग",
    },
    heroTitle: "चिकित्सा नवाचार और वैश्विक स्वास्थ्य सेवा उत्कृष्टता को आगे बढ़ाना",
    heroSub:
      "विश्वसनीय रोगी देखभाल और नैदानिक अनुसंधान प्रदान करने के लिए बहु-विषयक डॉक्टरों, इंजीनियरों और प्रमुख अस्पतालों का संगम।",
    teamBadge: "हमारी बहु-विषयक टीम",
    teamTitle: "क्लिनिकल और इंजीनियरिंग फाउंडेशन",
    teamIntro:
      "SQUARE MEDTECH प्रशिक्षित स्वास्थ्य पेशेवरों और बायोमेडिकल इंजीनियरों की एक टीम द्वारा निर्मित है जो व्यावहारिक मेडटेक विकास और रोगी देखभाल के लिए मिलकर काम कर रही है:",
    teamClosing:
      "हमारी टीम नैदानिक अनुसंधान, नियामक मामलों, चिकित्सा डेटा प्रबंधन और प्रत्यक्ष रोगी देखभाल के अनुभव को जोड़कर वास्तविक चिकित्सा समाधान प्रदान करती है।",
    specialties: [
      [
        "कार्डियोवैस्कुलर मेडिसिन",
        "अल्ट्रा-सोनोग्राफी",
        "दंत चिकित्सा (डेंटिस्ट्री)",
      ],
      [
        "ऑर्थोपेडिक सर्जरी",
        "जनरल प्रैक्टिशनर्स",
        "इंजीनियरिंग प्रोफेशनल्स",
      ],
    ],
    ecoBadge: "मेडिकल इकोसिस्टम",
    ecoTitle: "बहु-विषयक चिकित्सा पारिस्थितिकी तंत्र",
    ecoSub:
      "SQUARE MEDTECH पांच समर्पित सहायक संस्थाओं के माध्यम से विशेष स्वास्थ्य सेवा, अनुसंधान और चिकित्सा उपकरण सेवाएं प्रदान करता है:",
    replayOrbit: "ऑर्बिट फ्लो फिर देखें",
    parentHub: "पैरेंट हब",
    parentHubSub: "मेडटेक अनुसंधान एवं स्वास्थ्य केंद्र",
    subDesc: {
      medtrust: "अंतर्राष्ट्रीय रोगी देखभाल और डॉक्टर प्रशिक्षण",
      advisory: "पेशेवर अनुसंधान एवं नियामक सलाहकार",
      jismt: "अंतर्राष्ट्रीय पीयर-रिव्यूड जर्नल",
      great: "चिकित्सा उत्पाद सोर्सिंग और प्रमाणित उपकरण",
      edutrust: "अंतर्राष्ट्रीय शिक्षा परामर्श केंद्र",
    },
    wingsBadge: "SQUARE MEDTECH की समर्पित क्लिनिकल शाखा",
    wingsTitle: "रोगियों और चिकित्सकों के लिए दो विशेष विंग",
    wingsSub:
      "SQUARE MEDTRUST रोगी- और डॉक्टर-केंद्रित नैदानिक शाखा के रूप में दो मुख्य स्तंभों पर कार्य करता है:",
    wing1Tag: "विंग 01 • रोगी देखभाल",
    wing1Title: "अंतर्राष्ट्रीय रोगी देखभाल",
    wing1Bullets: [
      "द्वितीय चिकित्सा राय (Second Opinion) और MDT बोर्ड समीक्षा",
      "ऑनलाइन डॉक्टर परामर्श और व्यक्तिगत उपचार योजना",
      "चीन में संपूर्ण अस्पताल रेफरल और देखभाल समन्वय",
    ],
    wing1Btn: "रोगी देखभाल देखें",
    wing2Tag: "विंग 02 • मेडिकल फेलोशिप",
    wing2Title: "अंतर्राष्ट्रीय डॉक्टर प्रशिक्षण",
    wing2Bullets: [
      "चीन के प्रमुख अस्पतालों में क्लिनिकल मेंटरशिप और व्यावहारिक अनुभव",
      "30 चिकित्सा विशेषज्ञताओं में 6-चरणीय संरचित प्रशिक्षण",
      "प्रशिक्षण पूरा करने पर आधिकारिक प्रमाण पत्र",
    ],
    wing2Btn: "डॉक्टर्स केयर देखें",

    docCareBadge: "वैश्विक चिकित्सक और अनुसंधान पारिस्थितिकी तंत्र",
    docCareTitle: "इंटरनेशनल डॉक्टर्स केयर",
    docCareSub:
      "चीन में व्यावहारिक नैदानिक प्रशिक्षण, अनुसंधान परामर्श, ओपन-एक्सेस प्रकाशन और प्रमाणित चिकित्सा उत्पाद सोर्सिंग के माध्यम से चिकित्सकों और शोधकर्ताओं को सशक्त बनाना।",
    tabs: [
      { id: "A", code: "01", title: "डॉक्टर्स ट्रेनिंग", sub: "Square MedTrust" },
      { id: "B", code: "02", title: "रिसर्च कंसल्टिंग", sub: "Square Advisory" },
      { id: "C", code: "03", title: "रिसर्च जर्नल", sub: "www.jnlsmt.org" },
      { id: "D", code: "04", title: "प्रोडक्ट सोर्सिंग", sub: "Great Square" },
    ],

    tabA: {
      tag: "SQUARE MEDTRUST क्लिनिकल फेलोशिप",
      heading: "अंतर्राष्ट्रीय डॉक्टर प्रशिक्षण कार्यक्रम",
      desc: "Square MedTrust चीन के शीर्ष अस्पतालों में संरचित प्रशिक्षण अवसरों के माध्यम से नैदानिक ज्ञान, विशेष कौशल और अंतर्राष्ट्रीय चिकित्सा अनुभव बढ़ाने के लिए अंतर्राष्ट्रीय डॉक्टर प्रशिक्षण कार्यक्रम प्रदान करता है।",
      highlights: [
        "बेडसाइड क्लिनिकल प्रैक्टिस और वास्तविक अस्पताल केस",
        "चीन के अनुभवी विशेषज्ञ डॉक्टरों द्वारा 1-ऑन-1 मेंटरशिप",
        "आधुनिक देखभाल वातावरण, सिमुलेशन और अनुसंधान अनुभव",
      ],
      stats: [
        { num: "30", label: "चिकित्सा विशेषज्ञताएं" },
        { num: "6", label: "चरणीय आवेदन प्रक्रिया" },
        { num: "1", label: "समापन प्रमाण पत्र" },
      ],
      durLabel: "लचीली प्रशिक्षण अवधि",
      durNote:
        "प्रशिक्षण की अवधि विशेषज्ञता और प्रारूप के अनुसार भिन्न होती है—संक्षिप्त क्लिनिकल प्लेसमेंट से लेकर फेलोशिप-शैली के कार्यक्रम तक। आपका मार्ग सत्यापित होते ही कार्यक्रम तय हो जाता है।",
      durations: [
        { id: "1w", label: "1 सप्ताह", format: "केंद्रित वार्ड ऑब्जर्वरशिप और क्लिनिकल एक्सपोजर" },
        { id: "2w", label: "2 सप्ताह", format: "गहन विशेषज्ञ शैडोइंग और केस समीक्षा" },
        { id: "3w", label: "3 सप्ताह", format: "व्यावहारिक स्किल लैब और टीचिंग राउंड्स" },
        { id: "1m", label: "1 महीना", format: "संक्षिप्त क्लिनिकल प्लेसमेंट और पर्यवेक्षित अभ्यास" },
        { id: "2m", label: "2 महीने", format: "अंतर-विभागीय रोटेशन और व्यावहारिक प्रशिक्षण" },
        { id: "3m", label: "3 महीने", format: "उन्नत विशेषज्ञता प्रशिक्षण और क्लिनिकल अनुसंधान" },
        { id: "6m", label: "6 महीने", format: "विस्तृत क्लिनिकल अटैचमेंट और सिमुलेशन प्रशिक्षण" },
        { id: "1y", label: "1 वर्ष", format: "पूर्ण फेलोशिप-शैली नैदानिक कार्यक्रम" },
      ],
      pathwayTitle: "नामांकन से प्रमाण पत्र तक के 6 चरण",
      steps: [
        { n: "01", t: "नामांकन शुरू करें", d: "अपनी पृष्ठभूमि, रुचि और लक्ष्य बताएं" },
        { n: "02", t: "योग्यता मूल्यांकन", d: "विशेषज्ञ पैनल दस्तावेजों का सत्यापन करता है" },
        { n: "03", t: "पाथवे मैचिंग", d: "उपयुक्त विभाग और अवधि का चयन" },
        { n: "04", t: "पर्यवेक्षित अभ्यास", d: "विशेषज्ञ डॉक्टरों के मार्गदर्शन में प्रशिक्षण" },
        { n: "05", t: "प्रगति मूल्यांकन", d: "नैदानिक कौशल और सीखने का मूल्यांकन" },
        { n: "06", t: "कार्यक्रम समापन", d: "आधिकारिक समापन प्रमाण पत्र प्रदान" },
      ],
      discTitle: "30 नैदानिक विशेषज्ञता क्षेत्र",
      disciplines: [
        "कार्डियोलॉजी",
        "रेस्पिरेटरी",
        "एंडोक्राइन",
        "नेत्र शल्य चिकित्सा",
        "कर्ण शल्य चिकित्सा",
        "दंत शल्य चिकित्सा",
        "ऑन्कोलॉजी",
        "हेमेटोलॉजी",
        "न्यूरोलॉजी",
        "ऑर्थोपेडिक्स",
        "गैस्ट्रोएंटरोलॉजी",
        "पारंपरिक चीनी चिकित्सा",
        "नेफ्रोलॉजी",
        "यूरोलॉजी",
        "जनरल सर्जरी",
        "इंटरनल मेडिसिन",
        "पीडियाट्रिक्स",
        "गायनेकोलॉजी",
        "जेरियाट्रिक्स",
        "क्रिटिकल केयर (ICU)",
        "रिहैबिलिटेशन",
        "रेडियोलॉजी",
        "न्यूक्लियर मेडिसिन",
        "रेडियोथेरेपी",
        "इमरजेंसी मेडिसिन",
        "स्टेम सेल थेरेपी",
        "चिकित्सा में AI",
        "संक्रामक रोग",
        "डर्मेटोलॉजी",
        "साइकियाट्री",
      ],
      ctaPrimary: "डॉक्टर्स ट्रेनिंग के लिए आवेदन करें",
    },

    tabB: {
      tag: "SQUARE ADVISORY और CRO अनुसंधान समाधान",
      heading: "रिसर्च कंसल्टिंग सेवाएं",
      desc: "हम शोधकर्ताओं, विश्वविद्यालय के विद्वानों, संकाय सदस्यों, स्नातकोत्तर छात्रों और स्वास्थ्य पेशेवरों के लिए मूल्य-आधारित नैदानिक परामर्श सेवाएं प्रदान करते हैं—जिसमें आपके वैज्ञानिक कार्य का पूर्ण स्वामित्व आपके पास रहता है।",
      pillars: [
        "EU MDR, FDA और NMPA नियामक रणनीति",
        "क्लिनिकल ट्रायल, CRO और PMCF सहायता",
        "सुव्यवस्थित क्लिनिकल डेटा प्रबंधन",
      ],
      items: [
        { title: "रिसर्च मेंटरशिप प्रोग्राम", sub: "अध्ययन की अवधारणा से लेकर कार्यान्वयन तक 1-ऑन-1 मार्गदर्शन" },
        { title: "मैनुस्क्रिप्ट लेखन सहायता", sub: "वैज्ञानिक संरचना, अकादमिक संपादन और जर्नल तैयारी" },
        { title: "रिसर्च प्रोटोकॉल विकास", sub: "सटीक अध्ययन डिजाइन, मानदंड और नैदानिक लक्ष्य" },
        { title: "सांख्यिकीय विश्लेषण सहायता", sub: "बायोस्टैटिस्टिक्स, सैंपल साइज और डेटा मॉडलिंग" },
        { title: "व्यावहारिक नैदानिक कार्यान्वयन मार्गदर्शन", sub: "अस्पताल की कार्यप्रणाली में प्रोटोकॉल लागू करना" },
        { title: "साहित्य समीक्षा और मेटा-विश्लेषण सहायता", sub: "PRISMA-अनुरूप व्यवस्थित समीक्षा और साक्ष्य संश्लेषण" },
        { title: "नैतिकता और नियामक मार्गदर्शन", sub: "IRB/नैतिकता समिति दस्तावेज और वैश्विक अनुपालन" },
        { title: "अनुदान और थीसिस सहायता", sub: "अकादमिक थीसिस और अनुसंधान फंडिंग प्रस्ताव तैयार करना" },
        { title: "नियामक रणनीति और नेविगेशन", sub: "QMS, तकनीकी फाइलें और EU MDR / FDA / NMPA अनुमोदन" },
        { title: "अध्ययन के लिए बजट और संसाधन योजना", sub: "सटीक परीक्षण लागत अनुमान और संसाधन आवंटन" },
      ],
      ctaPrimary: "रिसर्च एडवाइजरी टीम से संपर्क करें",
    },

    tabC: {
      tag: "ओपन-एक्सेस पीयर-रिव्यूड जर्नल (ISSN 2789-1234)",
      heading: "जर्नल ऑफ इंटरनेशनल स्क्वायर मेडटेक (JISMT)",
      desc: "चिकित्सा विज्ञान, बायोमेडिकल इंजीनियरिंग और स्वास्थ्य नवाचार में ज्ञान को आगे बढ़ाने वाला एक बहु-विषयक, डबल-ब्लाइंड पीयर-रिव्यूड ओपन-एक्सेस जर्नल—औसत 14-दिन की समीक्षा अवधि के साथ।",
      badges: [
        "ISSN 2789-1234",
        "डबल-ब्लाइंड पीयर रिव्यू",
        "औसत 14-दिन में समीक्षा",
        "100% ओपन एक्सेस",
      ],
      pubTitle: "प्रकाशन के अवसर",
      items: [
        { title: "मौलिक अनुसंधान लेख (Original Research)", sub: "अनुभवजन्य नैदानिक, बायोमेडिकल और ट्रांसलेशनल अध्ययन" },
        { title: "नैदानिक अध्ययन (Clinical Studies)", sub: "अवलोकन परीक्षण, शल्य चिकित्सा परिणाम और रोगी समूह" },
        { title: "केस रिपोर्ट्स (Case Reports)", sub: "नवीन नैदानिक निष्कर्ष और दुर्लभ चिकित्सीय मामले" },
        { title: "समीक्षा लेख (Review Articles)", sub: "वर्णनात्मक, व्यवस्थित समीक्षा और मेटा-विश्लेषण" },
        { title: "चिकित्सा प्रौद्योगिकी अनुसंधान", sub: "बायोसेंसर, मेडिकल इमेजिंग, रोबोटिक्स और AI डायग्नोस्टिक्स" },
        { title: "हेल्थकेयर इनोवेशन पेपर्स", sub: "क्लिनिकल प्रोटोकॉल, डिजिटल हेल्थ और अस्पताल प्रणाली" },
      ],
      ctaPrimary: "हमारा जर्नल देखें (www.jnlsmt.org)",
      ctaSecondary: "मैनुस्क्रिप्ट जमा करने हेतु पूछें",
    },

    tabD: {
      tag: "GREAT SQUARE वैश्विक चिकित्सा आपूर्ति सेवा",
      heading: "चिकित्सा उत्पाद सोर्सिंग सेवा",
      desc: "Square MedTech विश्वसनीय अंतर्राष्ट्रीय नेटवर्क के माध्यम से डॉक्टरों, अस्पतालों और स्वास्थ्य संस्थानों को प्रमाणित चिकित्सा उत्पाद और स्वास्थ्य प्रौद्योगिकियां प्राप्त करने में सहायता करता है।",
      items: [
        { title: "चिकित्सा उपकरण (Medical Devices)", sub: "प्रमाणित इंटरवेंशनल, सर्जिकल और विशेष नैदानिक उपकरण" },
        { title: "डायग्नोस्टिक उपकरण", sub: "अल्ट्रासाउंड, इमेजिंग, पॉइंट-ऑफ-केयर और विश्लेषणात्मक प्रणाली" },
        { title: "अस्पताल उपकरण", sub: "ICU, ऑपरेशन थिएटर, वार्ड और पुनर्वास अवसंरचना" },
        { title: "हेल्थकेयर उपभोग्य वस्तुएं", sub: "स्टेराइल क्लिनिकल डिस्पोजेबल, सर्जिकल आपूर्ति और PPE" },
        { title: "अनुसंधान और प्रयोगशाला उत्पाद", sub: "बायोमेडिकल लैब उपकरण, अभिकर्मक और परीक्षण किट" },
        { title: "नवीन चिकित्सा प्रौद्योगिकियां", sub: "अगली पीढ़ी के स्मार्ट हेल्थ मॉनिटर और AI क्लिनिकल टूल्स" },
      ],
      ctaPrimary: "मेडिकल सोर्सिंग कोटेशन मांगें",
    },

    footerAbout:
      "चीन और बांग्लादेश के बीच चिकित्सा प्रौद्योगिकी, नैदानिक अनुसंधान और विश्वसनीय अंतर्राष्ट्रीय रोगी देखभाल को आगे बढ़ाना।",
    footerOffices: "हमारे कार्यालय",
    chinaLabel: "चीन कार्यालय:",
    chinaAddr:
      "436, बिल्डिंग D, नंबर 48 गाओफू सेंटर, गोंगहे इंडस्ट्रियल रोड, बाओआन, शेन्ज़ेन, ग्वांगडोंग, चीन। पिन कोड: 518000।",
    dhakaLabel: "ढाका कार्यालय:",
    dhakaAddr:
      "रूम नंबर: 4, लेवल 11, मेडोना टावर, 28 मोहाखाली C/A, ढाका, बांग्लादेश, पोस्टल कोड: 1213।",
    footerWebsites: "आधिकारिक वेबसाइटें",
    footerReady: "क्या आप शुरू करने के लिए तैयार हैं ?",
    footerReadySub:
      "चिकित्सा केस मूल्यांकन, अस्पताल रेफरल या डॉक्टर प्रशिक्षण जानकारी के लिए सीधे हमारी टीम से जुड़ें:",
    emailPlaceholder: "ईमेल या प्रश्न दर्ज करें",
    contactBtn: "संपर्क करें",
    copyright: "कॉपीराइट © स्क्वायर मेड टेक | सर्वाधिकार सुरक्षित",
    waSupport: "प्रत्यक्ष WhatsApp सहायता",
  },

  RU: {
    nav: {
      home: "Главная",
      about: "О нас",
      services: "Услуги",
      treatments: "Лечение",
      stories: "Истории",
      partners: "Партнёры",
      blogs: "Блог",
    },
    heroTitle: "Развитие медицинских инноваций и мирового здравоохранения",
    heroSub:
      "Объединяя врачей разных специальностей, биомедицинских инженеров и ведущие клиники для надёжной медицинской помощи и клинических исследований.",
    teamBadge: "НАША МУЛЬТИДИСЦИПЛИНАРНАЯ КОМАНДА",
    teamTitle: "Клиническая и инженерная база",
    teamIntro:
      "SQUARE MEDTECH создана командой квалифицированных врачей и инженеров, работающих вместе над развитием медицинских технологий и клинической практики:",
    teamClosing:
      "Наша команда сочетает практический опыт в клинических исследованиях, регуляторных вопросах, управлении медицинскими данными и непосредственном лечении пациентов.",
    specialties: [
      [
        "Кардиология",
        "Ультразвуковая диагностика",
        "Стоматология",
      ],
      [
        "Ортопедическая хирургия",
        "Врачи общей практики",
        "Инженеры медицинских систем",
      ],
    ],
    ecoBadge: "МЕДИЦИНСКАЯ ЭКОСИСТЕМА",
    ecoTitle: "Мультидисциплинарная медицинская экосистема",
    ecoSub:
      "SQUARE MEDTECH предоставляет специализированные медицинские, исследовательские и закупочные услуги через пять профильных подразделений:",
    replayOrbit: "Повторить анимацию",
    parentHub: "Главный хаб",
    parentHubSub: "Центр MedTech R&D и здравоохранения",
    subDesc: {
      medtrust: "Лечение иностранных пациентов и обучение врачей",
      advisory: "Профессиональный R&D и регуляторный консалтинг",
      jismt: "Международный рецензируемый научный журнал",
      great: "Поставки медицинского оборудования и изделий",
      edutrust: "Консультации по международному образованию",
    },
    wingsBadge: "КЛИНИЧЕСКОЕ ПОДРАЗДЕЛЕНИЕ SQUARE MEDTECH",
    wingsTitle: "Два специализированных направления для пациентов и врачей",
    wingsSub:
      "SQUARE MEDTRUST работает как клинический центр, ориентированный на пациентов и врачей, по двум ключевым направлениям:",
    wing1Tag: "Направление 01 • Помощь пациентам",
    wing1Title: "Международная помощь пациентам",
    wing1Bullets: [
      "Второе медицинское мнение и консилиумы MDT",
      "Онлайн-консультации врачей и подбор плана лечения",
      "Направление в клиники Китая и полное сопровождение",
    ],
    wing1Btn: "Помощь пациентам",
    wing2Tag: "Направление 02 • Стажировки врачей",
    wing2Title: "Международное обучение врачей",
    wing2Bullets: [
      "Клиническое наставничество и практика в больницах Китая",
      "30 медицинских специальностей и чёткий 6-этапный отбор",
      "Официальный сертификат об окончании стажировки",
    ],
    wing2Btn: "Программы для врачей",

    docCareBadge: "ГЛОБАЛЬНАЯ ЭКОСИСТЕМА ДЛЯ ВРАЧЕЙ И ИССЛЕДОВАТЕЛЕЙ",
    docCareTitle: "International Doctors Care",
    docCareSub:
      "Поддержка врачей, исследователей и медицинских учреждений через клиническую практику в Китае, научный консалтинг, публикации в журнале открытого доступа и поставки оборудования.",
    tabs: [
      { id: "A", code: "01", title: "Обучение врачей", sub: "Square MedTrust" },
      { id: "B", code: "02", title: "Научный консалтинг", sub: "Square Advisory" },
      { id: "C", code: "03", title: "Научный журнал", sub: "www.jnlsmt.org" },
      { id: "D", code: "04", title: "Поставки техники", sub: "Great Square" },
    ],

    tabA: {
      tag: "КЛИНИЧЕСКАЯ СТАЖИРОВКА SQUARE MEDTRUST",
      heading: "Международные программы обучения врачей",
      desc: "Square MedTrust предлагает международные программы повышения квалификации для врачей в ведущих больницах Китая с упором на клиническую практику и передовые технологии.",
      highlights: [
        "Клиническая практика у постели больного и разбор реальных случаев",
        "Индивидуальное наставничество ведущих специалистов Китая",
        "Современные клиники, симуляционные центры и научная работа",
      ],
      stats: [
        { num: "30", label: "Клинических специальностей" },
        { num: "6", label: "Этапов зачисления" },
        { num: "1", label: "Официальный сертификат" },
      ],
      durLabel: "Гибкая длительность обучения",
      durNote:
        "Срок обучения зависит от выбранной специальности и формата — от краткосрочной клинической стажировки до полноценной годовой ординатуры (fellowship).",
      durations: [
        { id: "1w", label: "1 неделя", format: "Обзорная практика в профильном отделении" },
        { id: "2w", label: "2 недели", format: "Интенсивная клиническая практика и разбор случаев" },
        { id: "3w", label: "3 недели", format: "Практические навыки и клинические обходы" },
        { id: "1m", label: "1 месяц", format: "Краткосрочная стажировка под руководством врача" },
        { id: "2m", label: "2 месяца", format: "Межотделенческая ротация и практика" },
        { id: "3m", label: "3 месяца", format: "Углублённая специализация и исследования" },
        { id: "6m", label: "6 месяцев", format: "Расширенная клиническая практика и симуляции" },
        { id: "1y", label: "1 год", format: "Полная программа клинической стипендии (Fellowship)" },
      ],
      pathwayTitle: "6 этапов от подачи заявки до получения сертификата",
      steps: [
        { n: "01", t: "Подача заявки", d: "Укажите опыт, специальность и цели" },
        { n: "02", t: "Проверка документов", d: "Комиссия проверяет дипломы и стаж" },
        { n: "03", t: "Подбор программы", d: "Выбор отделения и длительности курса" },
        { n: "04", t: "Клиническая практика", d: "Работа под контролем наставника" },
        { n: "05", t: "Оценка прогресса", d: "Контроль освоения практических навыков" },
        { n: "06", t: "Завершение курса", d: "Выдача официального сертификата" },
      ],
      discTitle: "30 клинических дисциплин",
      disciplines: [
        "Кардиология",
        "Пульмонология",
        "Эндокринология",
        "Офтальмохирургия",
        "Отохирургия",
        "Стоматологическая хирургия",
        "Онкология",
        "Гематология",
        "Неврология",
        "Ортопедия",
        "Гастроэнтерология",
        "Традиционная китайская медицина",
        "Нефрология",
        "Урология",
        "Общая хирургия",
        "Внутренние болезни",
        "Педиатрия",
        "Гинекология",
        "Гериатрия",
        "Реанимация и интенсивная терапия",
        "Реабилитация",
        "Радиология",
        "Ядерная медицина",
        "Лучевая терапия",
        "Неотложная медицина",
        "Клеточная терапия",
        "ИИ в медицине",
        "Инфекционные болезни",
        "Дерматология",
        "Психиатрия",
      ],
      ctaPrimary: "Подать заявку на обучение",
    },

    tabB: {
      tag: "SQUARE ADVISORY И CRO РЕШЕНИЯ",
      heading: "Научно-исследовательский консалтинг",
      desc: "Мы оказываем профессиональную консультационную поддержку исследователям, преподавателям, аспирантам и врачам при полном сохранении ваших авторских прав на научные разработки.",
      pillars: [
        "Регуляторная стратегия EU MDR, FDA и NMPA",
        "Клинические исследования, CRO и PMCF",
        "Управление клиническими данными",
      ],
      items: [
        { title: "Программа научного наставничества", sub: "Индивидуальное сопровождение от идеи до реализации" },
        { title: "Помощь в написании статей", sub: "Структурирование, редактура и подготовка к публикации" },
        { title: "Разработка протокола исследования", sub: "Дизайн исследования, критерии включения и конечные точки" },
        { title: "Статистический анализ данных", sub: "Биостатистика, расчёт выборки и моделирование" },
        { title: "Внедрение в клиническую практику", sub: "Адаптация протоколов к работе реальных клиник" },
        { title: "Литературный обзор и мета-анализ", sub: "Систематические обзоры по стандарту PRISMA" },
        { title: "Этика и регуляторное сопровождение", sub: "Подготовка досье для этического комитета (IRB)" },
        { title: "Поддержка грантов и диссертаций", sub: "Оформление заявок на гранты и научных работ" },
        { title: "Регуляторная стратегия", sub: "СМК (QMS), техдокументация и регистрация EU MDR/FDA/NMPA" },
        { title: "Бюджетирование и планирование ресурсов", sub: "Точный расчёт стоимости и ресурсов исследования" },
      ],
      ctaPrimary: "Связаться с научными консультантами",
    },

    tabC: {
      tag: "РЕЦЕНЗИРУЕМЫЙ ЖУРНАЛ ОТКРЫТОГО ДОСТУПА (ISSN 2789-1234)",
      heading: "Journal of International Square MedTech (JISMT)",
      desc: "Мультидисциплинарный научный журнал открытого доступа с двойным слепым рецензированием в области медицины, биоинженерии и инноваций. Средний срок рецензирования — 14 дней.",
      badges: [
        "ISSN 2789-1234",
        "Двойное слепое рецензирование",
        "Рецензия за 14 дней",
        "100% открытый доступ",
      ],
      pubTitle: "Возможности публикации",
      items: [
        { title: "Оригинальные научные статьи", sub: "Клинические, биомедицинские и трансляционные исследования" },
        { title: "Клинические исследования", sub: "Наблюдательные исследования и хирургические результаты" },
        { title: "Клинические случаи (Case Reports)", sub: "Новые диагностические находки и редкие случаи" },
        { title: "Обзорные статьи", sub: "Систематические обзоры и мета-анализы" },
        { title: "Исследования медицинских технологий", sub: "Биосенсоры, медицинская визуализация, робототехника и ИИ" },
        { title: "Инновации в здравоохранении", sub: "Клинические протоколы, телемедицина и цифровые системы" },
      ],
      ctaPrimary: "Перейти на сайт журнала (www.jnlsmt.org)",
      ctaSecondary: "Узнать о подаче рукописи",
    },

    tabD: {
      tag: "GREAT SQUARE МЕДИЦИНСКИЕ ПОСТАВКИ",
      heading: "Поставки медицинского оборудования и изделий",
      desc: "Square MedTech помогает врачам, больницам и медицинским центрам закупать сертифицированное медицинское оборудование и современные технологии через надёжную международную сеть.",
      items: [
        { title: "Медицинские изделия", sub: "Серфицированные хирургические и специализированные устройства" },
        { title: "Диагностическое оборудование", sub: "УЗИ-аппараты, системы визуализации и анализаторы" },
        { title: "Больничное оборудование", sub: "Оснащение реанимации (ОРИТ), операционных и палат" },
        { title: "Медицинские расходные материалы", sub: "Стерильные расходники, хирургические наборы и СИЗ" },
        { title: "Лабораторная продукция", sub: "Биомедицинские приборы, реагенты и тест-системы" },
        { title: "Инновационные медтехнологии", sub: "Умные мониторы здоровья и ИИ-инструменты диагностики" },
      ],
      ctaPrimary: "Запросить коммерческое предложение",
    },

    footerAbout:
      "Развитие медицинских технологий, клинических исследований и надёжной международной помощи пациентам между Китаем и Бангладеш.",
    footerOffices: "Наши офисы",
    chinaLabel: "Китай:",
    chinaAddr:
      "436, корпус D, № 48 Gaofu Center, Gonghe Industrial Road, район Баоань, Шэньчжэнь, Гуандун, Китай. Индекс: 518000.",
    dhakaLabel: "Дакка:",
    dhakaAddr:
      "Офис № 4, 11 этаж, Medona Tower, 28 Mohakhali C/A, Дакка, Бангладеш, индекс: 1213.",
    footerWebsites: "Официальные сайты",
    footerReady: "Готовы начать сотрудничество ?",
    footerReadySub:
      "Для оценки медицинских документов, направления в клинику или записи на обучение свяжитесь с нами:",
    emailPlaceholder: "Введите Email или вопрос",
    contactBtn: "Связаться",
    copyright: "Авторские права © Square Med Tech | Все права защищены",
    waSupport: "Поддержка в WhatsApp",
  },

  FR: {
    nav: {
      home: "Accueil",
      about: "À propos",
      services: "Services",
      treatments: "Traitements",
      stories: "Témoignages",
      partners: "Partenaires",
      blogs: "Blog",
    },
    heroTitle: "Faire progresser l'innovation médicale et l'excellence des soins mondiaux",
    heroSub:
      "Réunir des cliniciens multidisciplinaires, des ingénieurs biomédicaux et des institutions hospitalières de premier plan pour des soins fiables et la recherche clinique.",
    teamBadge: "NOTRE ÉQUIPE MULTIDISCIPLINAIRE",
    teamTitle: "Fondation Clinique & Ingénierie",
    teamIntro:
      "SQUARE MEDTECH réunit des professionnels de santé qualifiés et des ingénieurs biomédicaux collaborant pour faire progresser le développement MedTech et les soins cliniques :",
    teamClosing:
      "Ensemble, notre équipe combine une solide expérience en recherche clinique, affaires réglementaires, gestion des données médicales et soins directs aux patients.",
    specialties: [
      [
        "Médecine Cardiovasculaire",
        "Échographie Médicale",
        "Chirurgie Dentaire",
      ],
      [
        "Chirurgie Orthopédique",
        "Médecins Généralistes",
        "Ingénieurs Biomédicaux",
      ],
    ],
    ecoBadge: "ÉCOSYSTÈME MÉDICAL",
    ecoTitle: "Écosystème Médical Multidisciplinaire",
    ecoSub:
      "SQUARE MEDTECH déploie des services spécialisés de santé, de recherche et d'approvisionnement à travers cinq filiales dédiées :",
    replayOrbit: "Rejouer l'animation",
    parentHub: "Pôle Central",
    parentHubSub: "Pôle R&D MedTech & Santé",
    subDesc: {
      medtrust: "Soins aux Patients Internationaux & Formation des Médecins",
      advisory: "Conseil Professionnel en R&D & Affaires Réglementaires",
      jismt: "Revue Scientifique Internationale à Comité de Lecture",
      great: "Approvisionnement en Produits & Équipements Médicaux",
      edutrust: "Conseil en Éducation Internationale",
    },
    wingsBadge: "FILIALE CLINIQUE DÉDIÉE DE SQUARE MEDTECH",
    wingsTitle: "Deux Pôles Spécialisés pour Patients & Médecins",
    wingsSub:
      "SQUARE MEDTRUST opère comme une filiale clinique centrée sur les patients et les médecins autour de deux piliers :",
    wing1Tag: "Pôle 01 • Soins aux Patients",
    wing1Title: "Soins aux Patients Internationaux",
    wing1Bullets: [
      "Deuxième avis médical et réunions de concertation (RCP/MDT)",
      "Téléconsultations spécialisées et parcours personnalisé",
      "Orientation hospitalière complète et coordination en Chine",
    ],
    wing1Btn: "Découvrir les soins",
    wing2Tag: "Pôle 02 • Formation Médicale",
    wing2Title: "Formation des Médecins Internationaux",
    wing2Bullets: [
      "Mentorat clinique et immersion hospitalière pratique en Chine",
      "30 spécialités médicales avec admission en 6 étapes",
      "Certificat officiel d'accomplissement délivré en fin de stage",
    ],
    wing2Btn: "Découvrir l'espace médecins",

    docCareBadge: "ÉCOSYSTÈME MONDIAL MÉDECINS & RECHERCHE",
    docCareTitle: "International Doctors Care",
    docCareSub:
      "Accompagner les médecins, chercheurs cliniques et établissements de santé grâce à la formation pratique en Chine, au conseil en recherche, à la publication scientifique et à l'équipement médical.",
    tabs: [
      { id: "A", code: "01", title: "Formation Médecins", sub: "Square MedTrust" },
      { id: "B", code: "02", title: "Conseil Recherche", sub: "Square Advisory" },
      { id: "C", code: "03", title: "Revue Scientifique", sub: "www.jnlsmt.org" },
      { id: "D", code: "04", title: "Équipement Médical", sub: "Great Square" },
    ],

    tabA: {
      tag: "FELLOWSHIP CLINIQUE SQUARE MEDTRUST",
      heading: "Programmes Internationaux de Formation des Médecins",
      desc: "Square MedTrust propose des programmes structurés dans les meilleurs hôpitaux chinois afin de renforcer les connaissances cliniques, les compétences spécialisées et l'expérience médicale internationale.",
      highlights: [
        "Pratique clinique au chevet du patient et étude de cas réels",
        "Mentorat individuel par des spécialistes expérimentés en Chine",
        "Environnements hospitaliers modernes, simulation et recherche",
      ],
      stats: [
        { num: "30", label: "Spécialités couvertes" },
        { num: "6", label: "Étapes d'admission" },
        { num: "1", label: "Certificat officiel" },
      ],
      durLabel: "Durée de formation flexible",
      durNote:
        "La durée varie selon la spécialité et le format — d'un stage clinique court à un programme de type fellowship. Votre calendrier est finalisé dès validation de votre dossier.",
      durations: [
        { id: "1w", label: "1 Semaine", format: "Observation ciblée en service et exposition clinique" },
        { id: "2w", label: "2 Semaines", format: "Immersion spécialisée intensive et revue de cas" },
        { id: "3w", label: "3 Semaines", format: "Ateliers pratiques et visites cliniques guidées" },
        { id: "1m", label: "1 Mois", format: "Stage clinique court et pratique supervisée" },
        { id: "2m", label: "2 Mois", format: "Rotation inter-services et formation pratique" },
        { id: "3m", label: "3 Mois", format: "Immersion spécialisée avancée et recherche" },
        { id: "6m", label: "6 Mois", format: "Attachement clinique prolongé et simulation" },
        { id: "1y", label: "1 An", format: "Programme clinique complet de type Fellowship" },
      ],
      pathwayTitle: "Parcours en 6 étapes de l'inscription au certificat",
      steps: [
        { n: "01", t: "Inscription", d: "Présentez votre parcours, spécialité et objectifs" },
        { n: "02", t: "Évaluation", d: "Vérification des diplômes par notre comité" },
        { n: "03", t: "Affectation", d: "Orientation vers le service et la durée adaptés" },
        { n: "04", t: "Pratique supervisée", d: "Formation pratique sous mentorat spécialisé" },
        { n: "05", t: "Évaluation continue", d: "Mesure des compétences cliniques acquises" },
        { n: "06", t: "Certification", d: "Remise du certificat officiel de réussite" },
      ],
      discTitle: "30 disciplines cliniques couvertes",
      disciplines: [
        "Cardiologie",
        "Pneumologie",
        "Endocrinologie",
        "Chirurgie ophtalmologique",
        "Chirurgie otologique",
        "Chirurgie dentaire",
        "Oncologie",
        "Hématologie",
        "Neurologie",
        "Orthopédie",
        "Gastro-entérologie",
        "Médecine traditionnelle chinoise",
        "Néphrologie",
        "Urologie",
        "Chirurgie générale",
        "Médecine interne",
        "Pédiatrie",
        "Gynécologie",
        "Gériatrie",
        "Soins intensifs (USI)",
        "Rééducation fonctionnelle",
        "Radiologie",
        "Médecine nucléaire",
        "Radiothérapie",
        "Médecine d'urgence",
        "Thérapie cellulaire",
        "IA en médecine",
        "Maladies infectieuses",
        "Dermatologie",
        "Psychiatrie",
      ],
      ctaPrimary: "Postuler à la formation",
    },

    tabB: {
      tag: "SOLUTIONS SQUARE ADVISORY & CRO",
      heading: "Services de Conseil en Recherche Clinique",
      desc: "Nous accompagnons les chercheurs, universitaires, professeurs, doctorants et professionnels de santé dans leurs projets cliniques tout en préservant l'entière propriété intellectuelle de leurs travaux.",
      pillars: [
        "Stratégie réglementaire EU MDR, FDA & NMPA",
        "Essais cliniques, CRO & suivi PMCF",
        "Gestion et biostatistique des données cliniques",
      ],
      items: [
        { title: "Programme de mentorat recherche", sub: "Accompagnement individuel de l'idée à l'exécution clinique" },
        { title: "Aide à la rédaction de manuscrits", sub: "Structuration scientifique, révision et soumission" },
        { title: "Élaboration de protocoles", sub: "Conception rigoureuse, critères d'inclusion et objectifs" },
        { title: "Support en analyse statistique", sub: "Biostatistiques, taille d'échantillon et modélisation" },
        { title: "Mise en œuvre clinique pratique", sub: "Intégration des protocoles en milieu hospitalier" },
        { title: "Revue de littérature & méta-analyse", sub: "Synthèse systématique conforme aux normes PRISMA" },
        { title: "Éthique & conformité réglementaire", sub: "Dossiers de comité d'éthique (IRB) et normes mondiales" },
        { title: "Soutien aux thèses et subventions", sub: "Rédaction de projets de thèse et demandes de financement" },
        { title: "Stratégie réglementaire", sub: "SMQ (QMS), dossiers techniques et parcours EU MDR/FDA/NMPA" },
        { title: "Budgétisation & planification", sub: "Estimation précise des coûts et ressources d'étude" },
      ],
      ctaPrimary: "Consulter l'équipe recherche",
    },

    tabC: {
      tag: "REVUE EN LIBRE ACCÈS À COMITÉ DE LECTURE (ISSN 2789-1234)",
      heading: "Journal of International Square MedTech (JISMT)",
      desc: "Une revue scientifique multidisciplinaire en libre accès avec évaluation par les pairs en double aveugle, dédiée aux sciences médicales et à l'ingénierie biomédicale. Délai moyen d'évaluation : 14 jours.",
      badges: [
        "ISSN 2789-1234",
        "Évaluation en double aveugle",
        "Délai moyen de 14 jours",
        "100% Libre Accès",
      ],
      pubTitle: "Opportunités de publication",
      items: [
        { title: "Articles de recherche originale", sub: "Études cliniques, biomédicales et translationnelles" },
        { title: "Études cliniques", sub: "Essais observationnels, résultats chirurgicaux et cohortes" },
        { title: "Rapports de cas (Case Reports)", sub: "Découvertes diagnostiques et cas thérapeutiques rares" },
        { title: "Articles de synthèse (Reviews)", sub: "Revues systématiques et méta-analyses cliniques" },
        { title: "Recherche en technologies médicales", sub: "Biocapteurs, imagerie médicale, robotique et IA" },
        { title: "Innovation en santé", sub: "Protocoles cliniques, santé numérique et systèmes hospitaliers" },
      ],
      ctaPrimary: "Visiter notre revue (www.jnlsmt.org)",
      ctaSecondary: "Renseignements sur la soumission",
    },

    tabD: {
      tag: "APPROVISIONNEMENT MÉDICAL MONDIAL GREAT SQUARE",
      heading: "Service d'Approvisionnement en Produits Médicaux",
      desc: "Square MedTech aide les médecins, hôpitaux et établissements de santé à s'approvisionner en dispositifs médicaux certifiés et technologies innovantes via un réseau international fiable.",
      items: [
        { title: "Dispositifs médicaux", sub: "Dispositifs interventionnels, chirurgicaux et spécialisés" },
        { title: "Équipements de diagnostic", sub: "Échographie, imagerie médicale et systèmes d'analyse" },
        { title: "Équipements hospitaliers", sub: "Soins intensifs (USI), blocs opératoires et rééducation" },
        { title: "Consommables médicaux", sub: "Consommables stériles, fournitures chirurgicales et EPI" },
        { title: "Produits de recherche & laboratoire", sub: "Instruments biomédicaux, réactifs et kits de test" },
        { title: "Technologies médicales innovantes", sub: "Moniteurs connectés et outils cliniques assistés par IA" },
      ],
      ctaPrimary: "Demander un devis médical",
    },

    footerAbout:
      "Faire progresser la technologie médicale, la recherche clinique et les soins internationaux de confiance entre la Chine et le Bangladesh.",
    footerOffices: "Nos Bureaux",
    chinaLabel: "Chine :",
    chinaAddr:
      "436, Bâtiment D, N° 48 Gaofu Center, Gonghe Industrial Road, Bao'an, Shenzhen, Guangdong, Chine. Code postal : 518000.",
    dhakaLabel: "Dacca :",
    dhakaAddr:
      "Bureau N° 4, Niveau 11, Medona Tower, 28 Mohakhali C/A, Dacca, Bangladesh, Code postal : 1213.",
    footerWebsites: "Sites Web Officiels",
    footerReady: "Êtes-vous prêt à commencer ?",
    footerReadySub:
      "Pour une évaluation médicale, une orientation hospitalière ou une formation médicale, contactez notre équipe :",
    emailPlaceholder: "Entrez votre email ou demande",
    contactBtn: "Contactez-nous",
    copyright: "Copyright © Square Med Tech | Tous droits réservés",
    waSupport: "Support WhatsApp Direct",
  },

  AR: {
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      services: "الخدمات",
      treatments: "العلاجات",
      stories: "قصص النجاح",
      partners: "الشركاء",
      blogs: "المدونة",
    },
    heroTitle: "الارتقاء بالابتكار الطبي والتميز في الرعاية الصحية العالمية",
    heroSub:
      "نجمع نخبة الأطباء متعددي التخصصات ومهندسي الطب الحيوي والمؤسسات الطبية الرائدة لتقديم رعاية موثوقة وأبحاث سريرية متقدمة.",
    teamBadge: "فريقنا متعدد التخصصات",
    teamTitle: "الأساس السريري والهندسي",
    teamIntro:
      "تأسست SQUARE MEDTECH على يد فريق من الأطباء المتخصصين ومهندسي الطب الحيوي الذين يعملون معاً لتطوير التقنيات الطبية والرعاية السريرية:",
    teamClosing:
      "يجمع فريقنا بين الخبرة العملية في الأبحاث السريرية، والشؤون التنظيمية، وإدارة البيانات الطبية، والرعاية المباشرة للمرضى.",
    specialties: [
      [
        "طب القلب والأوعية الدموية",
        "التصوير بالموجات فوق الصوتية",
        "طب وجراحة الأسنان",
      ],
      [
        "جراحة العظام والمفاصل",
        "الأطباء الممارسون العامون",
        "مهندسو التقنيات الطبية",
      ],
    ],
    ecoBadge: "المنظومة الطبية",
    ecoTitle: "المنظومة الطبية المتكاملة متعددة التخصصات",
    ecoSub:
      "تقدم SQUARE MEDTECH خدمات الرعاية الصحية والأبحاث والتوريد الطبي عبر خمس مؤسسات متخصصة تابعة لها:",
    replayOrbit: "إعادة عرض المسار",
    parentHub: "المركز الرئيسي",
    parentHubSub: "مركز أبحاث التقنيات الطبية والرعاية",
    subDesc: {
      medtrust: "رعاية المرضى الدوليين وتدريب الأطباء",
      advisory: "الاستشارات البحثية والتنظيمية المتخصصة",
      jismt: "مجلة علمية دولية محكّمة",
      great: "توريد المنتجات والمعدات الطبية المعتمدة",
      edutrust: "استشارات التعليم الطبي الدولي",
    },
    wingsBadge: "الذراع السريري المتخصص لـ SQUARE MEDTECH",
    wingsTitle: "جناحان متخصصان للمرضى والأطباء",
    wingsSub:
      "تعمل SQUARE MEDTRUST كمؤسسة سريرية تركز على المرضى والأطباء من خلال ركيزتين أساسيتين:",
    wing1Tag: "الجناح 01 • رعاية المرضى",
    wing1Title: "رعاية المرضى الدوليين",
    wing1Bullets: [
      "الرأي الطبي الثاني ومراجعة اللجان الطبية متعددة التخصصات (MDT)",
      "استشارات طبية عبر الإنترنت وتخصيص خطط العلاج",
      "الإحالة إلى المستشفيات وتنسيق الرعاية الكاملة في الصين",
    ],
    wing1Btn: "استكشف رعاية المرضى",
    wing2Tag: "الجناح 02 • الزمالة الطبية",
    wing2Title: "تدريب الأطباء الدوليين",
    wing2Bullets: [
      "إشراف سريري وتدريب عملي مباشر في كبرى مستشفيات الصين",
      "30 تخصصاً طبياً عبر 6 خطوات قبول منظمة",
      "شهادة إتمام رسمية معتمدة للأطباء المتدربين",
    ],
    wing2Btn: "استكشف خدمات الأطباء",

    docCareBadge: "المنظومة العالمية للأطباء والبحث العلمي",
    docCareTitle: "رعاية وتدريب الأطباء الدوليين",
    docCareSub:
      "تمكين الأطباء والباحثين والمؤسسات الصحية من خلال التدريب السريري العملي في الصين، والاستشارات البحثية، والنشر العلمي، وتوريد المعدات الطبية.",
    tabs: [
      { id: "A", code: "01", title: "تدريب الأطباء", sub: "Square MedTrust" },
      { id: "B", code: "02", title: "الاستشارات البحثية", sub: "Square Advisory" },
      { id: "C", code: "03", title: "المجلة العلمية", sub: "www.jnlsmt.org" },
      { id: "D", code: "04", title: "توريد المعدات", sub: "Great Square" },
    ],

    tabA: {
      tag: "برنامج الزمالة السريرية SQUARE MEDTRUST",
      heading: "برامج تدريب الأطباء الدوليين",
      desc: "تقدم Square MedTrust برامج تدريبية متكاملة للأطباء لتعزيز المعرفة السريرية والمهارات التخصصية والخبرة الطبية الدولية في أفضل المستشفيات الصينية.",
      highlights: [
        "ممارسة سريرية مباشرة ومتابعة حالات واقعية في المستشفيات",
        "إشراف فردي مباشر من نخبة الأطباء الاستشاريين في الصين",
        "بيئة طبية حديثة وتدريب بالمحاكاة وتجربة بحثية متكاملة",
      ],
      stats: [
        { num: "30", label: "تخصصاً طبياً" },
        { num: "6", label: "خطوات للتسجيل" },
        { num: "1", label: "شهادة إتمام رسمية" },
      ],
      durLabel: "مدة التدريب المرنة",
      durNote:
        "تتنوع مدة التدريب حسب التخصص والنظام — من فترات معايشة سريرية قصيرة إلى برامج زمالة متكاملة. يتم تثبيت جدولك فور اعتماد مسارك.",
      durations: [
        { id: "1w", label: "أسبوع واحد", format: "معايشة سريرية مركزة في الأقسام التخصصية" },
        { id: "2w", label: "أسبوعان", format: "مرافقة استشارية مكثفة ومناقشة الحالات" },
        { id: "3w", label: "3 أسابيع", format: "مختبرات المهارات التطبيقية والجولات التعليمية" },
        { id: "1m", label: "شهر واحد", format: "تدريب سريري قصير وممارسة تحت الإشراف" },
        { id: "2m", label: "شهران", format: "تناوب بين الأقسام وتدريب عملي متقدم" },
        { id: "3m", label: "3 أشهر", format: "تعمق تخصصي متقدم ومشاركة في الأبحاث" },
        { id: "6m", label: "6 أشهر", format: "إلحاق سريري موسع وتدريب بالمحاكاة" },
        { id: "1y", label: "سنة كاملة", format: "برنامج زمالة سريرية شامل (Fellowship)" },
      ],
      pathwayTitle: "مسار التسجيل والحصول على الشهادة في 6 مراحل",
      steps: [
        { n: "01", t: "بدء التسجيل", d: "تقديم المؤهلات والتخصص والأهداف" },
        { n: "02", t: "تقييم الشهادات", d: "مراجعة واعتماد المؤهلات الطبية" },
        { n: "03", t: "تحديد المسار", d: "اختيار القسم والمدة المناسبة لك" },
        { n: "04", t: "الممارسة تحت الإشراف", d: "تدريب عملي بإشراف أطباء استشاريين" },
        { n: "05", t: "تقييم التقدم", d: "قياس المهارات والمخرجات السريرية" },
        { n: "06", t: "إتمام البرنامج", d: "إصدار شهادة الإتمام الرسمية المعتمدة" },
      ],
      discTitle: "30 تخصصاً طبياً وسريرياً",
      disciplines: [
        "طب القلب",
        "الأمراض الصدرية",
        "الغدد الصماء",
        "جراحة العيون",
        "جراحة الأذن",
        "جراحة الأسنان",
        "طب الأورام",
        "أمراض الدم",
        "طب الأعصاب",
        "جراحة العظام",
        "الجهاز الهضمي",
        "الطب الصيني التقليدي",
        "أمراض الكلى",
        "جراحة المسالك البولية",
        "الجراحة العامة",
        "الطب الباطني",
        "طب الأطفال",
        "أمراض النساء والتوليد",
        "طب الشيخوخة",
        "العناية المركزة (ICU)",
        "التأهيل الطبي",
        "الأشعة التشخيصية",
        "الطب النووي",
        "العلاج الإشعاعي",
        "طب الطوارئ",
        "العلاج بالخلايا الجذعية",
        "الذكاء الاصطناعي في الطب",
        "الأمراض المعدية",
        "الأمراض الجلدية",
        "الطب النفسي",
      ],
      ctaPrimary: "التقديم لتدريب الأطباء",
    },

    tabB: {
      tag: "حلول SQUARE ADVISORY والأبحاث السريرية",
      heading: "خدمات الاستشارات البحثية",
      desc: "نقدم خدمات استشارية سريرية متقدمة للباحثين وأعضاء هيئة التدريس وطلاب الدراسات العليا والأطباء، مع احتفاظك بالملكية الفكرية الكاملة لأعمالك العلمية.",
      pillars: [
        "استراتيجيات الاعتماد EU MDR و FDA و NMPA",
        "التجارب السريرية وخدمات CRO والمتابعة",
        "إدارة وتحليل البيانات السريرية بدقة",
      ],
      items: [
        { title: "برنامج الإرشاد البحثي", sub: "توجيه فردي من فكرة الدراسة حتى التنفيذ السريري" },
        { title: "المساعدة في كتابة الأبحاث", sub: "الهيكلة العلمية والتحرير الأكاديمي والجاهزية للنشر" },
        { title: "تطوير بروتوكولات البحث", sub: "تصميم الدراسة ومعايير الشمول والأهداف السريرية" },
        { title: "دعم التحليل الإحصائي", sub: "الإحصاء الحيوي وحساب حجم العينة ونمذجة البيانات" },
        { title: "إرشادات التطبيق السريري العملي", sub: "تطبيق البروتوكولات البحثية داخل المستشفيات" },
        { title: "مراجعة الأدبيات والتحليل التلوي", sub: "مراجعات منهجية متوافقة مع معايير PRISMA" },
        { title: "الإرشاد الأخلاقي والتنظيمي", sub: "ملفات لجان الأخلاقيات (IRB) والامتثال الدولي" },
        { title: "دعم المنح والرسائل العلمية", sub: "إعداد مقترحات رسائل الماجستير والدكتوراه والتمويل" },
        { title: "الاستراتيجية التنظيمية", sub: "أنظمة الجودة QMS والملفات الفنية لـ EU MDR/FDA/NMPA" },
        { title: "تخطيط الميزانية والموارد", sub: "تقدير دقيق لتكاليف التجارب السريرية وتوزيع الموارد" },
      ],
      ctaPrimary: "استشر فريق الأبحاث",
    },

    tabC: {
      tag: "مجلة علمية محكّمة مفتوحة الوصول (ISSN 2789-1234)",
      heading: "مجلة سكوير ميدتك الدولية (JISMT)",
      desc: "منصة علمية متعددة التخصصات مفتوحة الوصول تخضع للتحكيم المزدوج المجهول، وتهدف إلى نشر الابتكارات في العلوم الطبية والهندسة الحيوية بمتوسط مراجعة 14 يوماً.",
      badges: [
        "ISSN 2789-1234",
        "تحكيم علمي مزدوج",
        "متوسط مراجعة 14 يوماً",
        "وصول مفتوح 100%",
      ],
      pubTitle: "فرص النشر العلمي",
      items: [
        { title: "مقالات البحث الأصلي", sub: "الدراسات السريرية والطبية الحيوية التطبيقية" },
        { title: "الدراسات السريرية", sub: "التجارب الرصدية ونتائج الجراحة ودراسات المرضى" },
        { title: "تقارير الحالات السريرية", sub: "الاكتشافات التشخيصية الجديدة والحالات النادرة" },
        { title: "المقالات المرجعية", sub: "المراجعات المنهجية والتحليلات التلوية" },
        { title: "أبحاث التقنيات الطبية", sub: "أجهزة الاستشعار والتصوير الطبي والروبوتات والذكاء الاصطناعي" },
        { title: "أوراق الابتكار الصحي", sub: "البروتوكولات السريرية والصحة الرقمية وأنظمة المستشفيات" },
      ],
      ctaPrimary: "اضغط لزيارة المجلة (www.jnlsmt.org)",
      ctaSecondary: "الاستفسار عن تقديم بحث",
    },

    tabD: {
      tag: "التوريد الطبي العالمي GREAT SQUARE",
      heading: "خدمة توريد المنتجات والمعدات الطبية",
      desc: "تساعد Square MedTech الأطباء والمستشفيات والمؤسسات الصحية في توفير منتجات ومعدات طبية موثوقة ومطابقة للمعايير الدولية عبر شبكة موردين معتمدين.",
      items: [
        { title: "الأجهزة الطبية", sub: "أجهزة القسطرة والجراحة والتخصصات السريرية المعتمدة" },
        { title: "معدات التشخيص", sub: "أجهزة السونار والتصوير الطبي وأنظمة التحليل" },
        { title: "تجهيزات المستشفيات", sub: "تجهيزات العناية المركزة وغرف العمليات والأقسام" },
        { title: "المستهلكات الطبية", sub: "المستلزمات المعقمة والأدوات الجراحية ومعدات الوقاية" },
        { title: "منتجات الأبحاث والمختبرات", sub: "أجهزة المختبرات الطبية والكواشف ومجموعات الفحص" },
        { title: "التقنيات الطبية المبتكرة", sub: "أجهزة المراقبة الذكية وأدوات التشخيص بالذكاء الاصطناعي" },
      ],
      ctaPrimary: "اطلب عرض سعر للتوريد الطبي",
    },

    footerAbout:
      "الريادة في التقنيات الطبية والأبحاث السريرية والرعاية الصحية الدولية الموثوقة بين الصين وبنغلاديش.",
    footerOffices: "مكاتبنا",
    chinaLabel: "مكتب الصين:",
    chinaAddr:
      "436، مبنى D، رقم 48 مركز غاوفو، طريق غونغهي الصناعي، باوان، شنتشن، قوانغدونغ، الصين. الرمز البريدي: 518000.",
    dhakaLabel: "مكتب دكا:",
    dhakaAddr:
      "غرفة رقم 4، الطابق 11، برج ميدونا، 28 موهاخالي، دكا، بنغلاديش، الرمز البريدي: 1213.",
    footerWebsites: "المواقع الرسمية",
    footerReady: "هل أنت مستعد للبدء ؟",
    footerReadySub:
      "لتقييم الحالات الطبية أو الإحالة للمستشفيات أو الاستفسار عن تدريب الأطباء، تواصل مع فريقنا مباشرة:",
    emailPlaceholder: "أدخل البريد الإلكتروني أو الاستفسار",
    contactBtn: "تواصل معنا",
    copyright: "حقوق النشر © Square Med Tech | جميع الحقوق محفوظة",
    waSupport: "دعم واتساب المباشر",
  },
};

/* ---------- Official Data ---------- */
const SUBSIDIARIES = [
  {
    num: "01",
    id: "medtrust",
    logo: "/logos/square-medtrust.png",
    name: "SQUARE MEDTRUST",
    color: "#8B1E9B",
    cardBg: "linear-gradient(90deg, #FFFFFF 0%, #FAF0FC 62%, #F3D9F9 100%)",
    borderColor: "#D89CE6",
    boxClass: "h-10 w-44 sm:h-11 sm:w-48",
  },
  {
    num: "02",
    id: "advisory",
    logo: "/logos/square-advisory.png",
    name: "SQUARE ADVISORY",
    color: "#5246D8",
    cardBg: "linear-gradient(90deg, #FFFFFF 0%, #F1F0FE 62%, #E2DFFD 100%)",
    borderColor: "#B3ACF2",
    boxClass: "h-10 w-44 sm:h-11 sm:w-48",
  },
  {
    num: "03",
    id: "jismt",
    logo: "/logos/jismt.png",
    name: "JOURNAL OF INTERNATIONAL SQUARE MEDTECH",
    color: "#0A84C6",
    cardBg: "linear-gradient(90deg, #FFFFFF 0%, #ECF7FD 62%, #D7EEFA 100%)",
    borderColor: "#8CCDF0",
    boxClass: "h-10 w-56 sm:h-11 sm:w-[262px]",
    wideScale: true,
  },
  {
    num: "04",
    id: "great",
    logo: "/logos/great-square.png",
    name: "GREAT SQUARE",
    color: "#D9820B",
    cardBg: "linear-gradient(90deg, #FFFFFF 0%, #FEF7EC 62%, #FBE9CE 100%)",
    borderColor: "#F2C685",
    boxClass: "h-6 w-40 sm:h-7 sm:w-44",
  },
  {
    num: "05",
    id: "edutrust",
    logo: "/logos/square-edutrust.png",
    name: "SQUARE EDUTRUST",
    color: "#62A614",
    cardBg: "linear-gradient(90deg, #FFFFFF 0%, #F4FAEC 62%, #E5F4D4 100%)",
    borderColor: "#B2DC82",
    boxClass: "h-10 w-44 sm:h-11 sm:w-48",
  },
];

/* ---------- Helpers ---------- */
function useInView(ref, threshold = 0.12) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setV(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return v;
}

function AutoTrimmedLogo({ src, alt, boxClass, wideScale = false }) {
  const [trimmedSrc, setTrimmedSrc] = useState(src);

  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      try {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);

        const data = ctx.getImageData(0, 0, w, h).data;
        let minX = w,
          minY = h,
          maxX = 0,
          maxY = 0;
        let found = false;

        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const alpha = data[(y * w + x) * 4 + 3];
            if (alpha > 12) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
              found = true;
            }
          }
        }

        if (found && maxX > minX && maxY > minY) {
          const trimW = maxX - minX + 1;
          const trimH = maxY - minY + 1;
          const out = document.createElement("canvas");
          out.width = trimW;
          out.height = trimH;
          out.getContext("2d").drawImage(canvas, minX, minY, trimW, trimH, 0, 0, trimW, trimH);
          setTrimmedSrc(out.toDataURL("image/png"));
        }
      } catch {
        // Fallback
      }
    };
  }, [src]);

  return (
    <div className={`flex shrink-0 items-center justify-center overflow-hidden ${boxClass}`}>
      <img
        src={trimmedSrc}
        alt={alt}
        className={`max-h-full w-full object-contain ${wideScale ? "scale-y-125" : ""}`}
      />
    </div>
  );
}

function SquareMedtechNavbarLogo({ className = "h-7 w-auto sm:h-8" }) {
  const [processedSrc, setProcessedSrc] = useState("/logos/square-medtech.png");

  useEffect(() => {
    const img = new Image();
    img.src = "/logos/square-medtech.png";
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth || img.width;
        canvas.height = img.naturalHeight || img.height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);

        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const d = imgData.data;

        for (let i = 0; i < d.length; i += 4) {
          const r = d[i];
          const g = d[i + 1];
          const b = d[i + 2];
          const a = d[i + 3];
          if (a === 0) continue;

          const isBurgundyAccent = r - g > 35 && r > b;
          if (!isBurgundyAccent) {
            d[i] = 255;
            d[i + 1] = 255;
            d[i + 2] = 255;
          }
        }
        ctx.putImageData(imgData, 0, 0);
        setProcessedSrc(canvas.toDataURL("image/png"));
      } catch {
        // Fallback
      }
    };
  }, []);

  return <img src={processedSrc} alt="SQUARE MEDTECH" className={`${className} object-contain`} />;
}

function HeartbeatDivider({ bg = "bg-white" }) {
  return (
    <div className={`relative flex h-9 w-full items-center justify-center overflow-hidden ${bg}`} aria-hidden="true">
      <svg viewBox="0 0 1200 44" preserveAspectRatio="none" className="h-full w-full">
        <line x1="0" y1="22" x2="1200" y2="22" stroke="#CBD5E1" strokeWidth="1" />
        <path
          d="M0,22 L420,22 L434,15 L442,22 L450,5 L462,39 L474,3 L485,30 L495,22 L640,22 L654,15 L662,22 L670,5 L682,39 L694,3 L705,30 L715,22 L1200,22"
          fill="none"
          stroke="#1557C0"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="ecg-double-pulse"
        />
      </svg>
    </div>
  );
}

function WaGlyph({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.6.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" />
    </svg>
  );
}

/* ---------- 30 Unique, Clinically Accurate SVG Icons for Each Specialty ---------- */
const SPECIALTY_ICONS = [
  // 0: Cardiology (Heart + ECG beat)
  {
    bg: "#FEF2F2",
    color: "#DC2626",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19.5 12.572l-7.5 7.428-7.5-7.428A5 5 0 1 1 12 6.006a5 5 0 1 1 7.5 6.572" />
        <path d="M8 12h2l1-2 2 4 1-2h2" />
      </svg>
    ),
  },
  // 1: Respiratory (Lungs)
  {
    bg: "#EFF6FF",
    color: "#1D4ED8",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4v8" />
        <path d="M12 12c-2-1-4-1-6 1-2 2-3 5-2 7 1 1 4 1 6 0 1-.6 2-1.5 2-3V12z" />
        <path d="M12 12c2-1 4-1 6 1 2 2 3 5 2 7-1 1-4 1-6 0-1-.6-2-1.5-2-3V12z" />
      </svg>
    ),
  },
  // 2: Endocrine (Butterfly Thyroid Gland)
  {
    bg: "#F5F3FF",
    color: "#6D28D9",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v18" />
        <path d="M10 11c-2.5-3-6-2.5-6 1.5s2.5 5.5 6 2.5" />
        <path d="M14 11c2.5-3 6-2.5 6 1.5s-2.5 5.5-6 2.5" />
      </svg>
    ),
  },
  // 3: Eye Surgery (Human Eye + Iris)
  {
    bg: "#ECFEFF",
    color: "#0891B2",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  // 4: Ear Surgery (Ear Anatomy)
  {
    bg: "#FFF7ED",
    color: "#C2410C",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 10a6 6 0 1 1 12 0c0 3-2 4.5-3 6.5-.7 1.4-1 3.5-3 3.5a2.5 2.5 0 0 1-2.5-2.5" />
        <path d="M10 10a2.5 2.5 0 0 1 5 0c0 1.5-1.5 2-2 3.5" />
      </svg>
    ),
  },
  // 5: Dental Surgery (Tooth / Molar)
  {
    bg: "#F0FDF4",
    color: "#15803D",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 4c-2 0-3.5 1.8-3.5 4.2 0 2.5 1.2 4.8 2 7.8.5 2 1.2 4 2.5 4s1.8-2.5 2.5-4.5c.4-1 1-1.5 1.5-1.5s1.1.5 1.5 1.5c.7 2 1.2 4.5 2.5 4.5s2-2 2.5-4c.8-3 2-5.3 2-7.8C20.5 5.8 19 4 17 4c-1.8 0-3 1-5 1s-3.2-1-5-1z" />
      </svg>
    ),
  },
  // 6: Oncology (Targeted Cell / Awareness Ribbon)
  {
    bg: "#FDF2F8",
    color: "#BE185D",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 13L7 21" />
        <path d="M12 13l5 8" />
        <path d="M8.5 10.5C7 8.5 8 4 12 4s5 4.5 3.5 6.5L12 13l-3.5-2.5z" />
      </svg>
    ),
  },
  // 7: Hematology (Blood Drop)
  {
    bg: "#FEF2F2",
    color: "#B91C1C",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2.5C12 2.5 5.5 9.8 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 9.8 12 2.5 12 2.5z" />
        <path d="M9.5 15.5a2.5 2.5 0 0 0 2.5 2.5" />
      </svg>
    ),
  },
  // 8: Neurology (Brain Hemispheres)
  {
    bg: "#EEF2FF",
    color: "#4338CA",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4.5a3 3 0 0 0-5.2 1.2A3 3 0 0 0 4.5 10a3 3 0 0 0 .8 5.5A3 3 0 0 0 8.5 20H12V4.5z" />
        <path d="M12 4.5a3 3 0 0 1 5.2 1.2A3 3 0 0 1 19.5 10a3 3 0 0 1-.8 5.5A3 3 0 0 1 15.5 20H12V4.5z" />
      </svg>
    ),
  },
  // 9: Orthopedics (Bone)
  {
    bg: "#F8FAFC",
    color: "#334155",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5l7-7z" />
      </svg>
    ),
  },
  // 10: Gastroenterology (Stomach)
  {
    bg: "#FFFBEB",
    color: "#B45309",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 3v4c0 2-3 2.5-3 6.5S9 20 14 20c3.5 0 6-2.5 6-6.5S17 7 14 7c-1.5 0-2 1-2 2.5" />
        <path d="M6 19v2" />
      </svg>
    ),
  },
  // 11: Traditional Chinese Medicine (Herbal Leaf & Mortar)
  {
    bg: "#ECFDF5",
    color: "#047857",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
  },
  // 12: Nephrology (Kidney)
  {
    bg: "#FEF2F2",
    color: "#991B1B",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 4c-4.5 0-8 3.5-8 8s3.5 8 8 8c2.2 0 4-1.3 4-3.2 0-1.6-1.4-2.3-1.4-4.8S18 8.8 18 7.2C18 5.3 16.2 4 14 4z" />
        <path d="M16.5 12H21" />
      </svg>
    ),
  },
  // 13: Urology (Urinary Tract / Bladder)
  {
    bg: "#EFF6FF",
    color: "#0369A1",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 4l3 5" />
        <path d="M18 4l-3 5" />
        <path d="M7 11c0-2 2.2-3 5-3s5 1 5 3c0 3.5-2.2 6-5 6s-5-2.5-5-6z" />
        <path d="M12 17v4" />
      </svg>
    ),
  },
  // 14: General Surgery (Surgical Scalpel)
  {
    bg: "#F0FDFA",
    color: "#0F766E",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 3l2 2-11 11-3 1 1-3L19 3z" />
        <path d="M3 21l4-4" />
      </svg>
    ),
  },
  // 15: Internal Medicine (Stethoscope)
  {
    bg: "#EFF6FF",
    color: "#1557C0",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 3v6a5 5 0 0 0 10 0V3" />
        <path d="M10 14v3a4 4 0 0 0 8 0v-4" />
        <circle cx="18" cy="11" r="2" />
      </svg>
    ),
  },
  // 16: Pediatrics (Infant / Child Care)
  {
    bg: "#FEFCE8",
    color: "#A16207",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M6 20a6 6 0 0 1 12 0" />
        <path d="M12 4c0-1 1-2 2-1.5" />
      </svg>
    ),
  },
  // 17: Gynecology (Maternal / Female Health Symbol)
  {
    bg: "#FDF2F8",
    color: "#DB2777",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="9" r="5" />
        <path d="M12 14v7" />
        <path d="M9 18h6" />
      </svg>
    ),
  },
  // 18: Geriatrics (Senior Care / Supportive Heart)
  {
    bg: "#F5F3FF",
    color: "#7C3AED",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="10" cy="6" r="2.5" />
        <path d="M7 21v-7l2.5-3.5L13 13v8" />
        <path d="M17 12v9" />
        <path d="M17 12a2 2 0 0 1 4 0" />
      </svg>
    ),
  },
  // 19: Critical Care (ICU Vital Monitor)
  {
    bg: "#FEF2F2",
    color: "#E11D48",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="13" rx="2" />
        <path d="M6 11h3l1.5-3 3 6 1.5-3H18" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
  // 20: Rehabilitation (Physiotherapy / Mobility)
  {
    bg: "#F0FDF4",
    color: "#16A34A",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="14" cy="5" r="2" />
        <path d="M7 14l4-4 3 2 4-3" />
        <path d="M9 20l2-5 4 2v4" />
      </svg>
    ),
  },
  // 21: Radiology (X-Ray / Diagnostic Scan Frame)
  {
    bg: "#EFF8FF",
    color: "#0284C7",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M12 7v10" />
        <path d="M8 9h8M8 12h8M9 15h6" />
      </svg>
    ),
  },
  // 22: Nuclear Medicine (Isotope / Atom)
  {
    bg: "#FFFBEB",
    color: "#D97706",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="2" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(30 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-30 12 12)" />
      </svg>
    ),
  },
  // 23: Radiotherapy (Targeted Radiation Beam)
  {
    bg: "#FFF7ED",
    color: "#EA580C",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="2" />
        <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
        <circle cx="12" cy="12" r="7" strokeDasharray="3 3" />
      </svg>
    ),
  },
  // 24: Emergency Medicine (Medical Cross / Urgent Care)
  {
    bg: "#FEF2F2",
    color: "#DC2626",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <path d="M12 8v8M8 12h8" />
      </svg>
    ),
  },
  // 25: Stem Cell Therapy (Cellular Division / Regeneration)
  {
    bg: "#F0FDFA",
    color: "#0D9488",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="10" r="5" />
        <circle cx="9" cy="10" r="1.5" />
        <circle cx="16.5" cy="15.5" r="4" />
        <circle cx="16.5" cy="15.5" r="1.2" />
      </svg>
    ),
  },
  // 26: AI in Medicine (Medical Neural Chip)
  {
    bg: "#EEF2FF",
    color: "#4F46E5",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <path d="M12 9v6M9 12h6" />
        <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
      </svg>
    ),
  },
  // 27: Infectious Diseases (Pathogen / Shield Defense)
  {
    bg: "#ECFDF5",
    color: "#059669",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="5" />
        <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
      </svg>
    ),
  },
  // 28: Dermatology (Epidermal Skin Layers)
  {
    bg: "#FFFBEB",
    color: "#B45309",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 8c4-2 8 2 12 0s6 0 6 0" />
        <path d="M3 13c4-2 8 2 12 0s6 0 6 0" />
        <path d="M3 18c4-2 8 2 12 0s6 0 6 0" />
      </svg>
    ),
  },
  // 29: Psychiatry (Mind & Cognitive Harmony)
  {
    bg: "#F3E8FF",
    color: "#7E22CE",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3a7 7 0 0 0-7 7c0 2.6 1.4 4.8 3.5 6v3h7v-3c2.1-1.2 3.5-3.4 3.5-6a7 7 0 0 0-7-7z" />
        <path d="M9.5 10.5c1-1.5 4-1.5 5 0" />
      </svg>
    ),
  },
];

/* ---------- 1. Official Website Navbar & Hero ---------- */
function NavbarAndHero({ lang, setLang, t, onNavigate }) {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [langMenu, setLangMenu] = useState(false);

  const navItems = [
    { label: t.nav.home, target: "top", active: true },
    { label: t.nav.about, target: "team" },
    { label: t.nav.services, target: "doctors-care", dropdown: true },
    { label: t.nav.treatments, target: "doctors-care" },
    { label: t.nav.stories, target: "ecosystem", dropdown: true },
    { label: t.nav.partners, target: "ecosystem", dropdown: true },
    { label: t.nav.blogs, target: "footer" },
  ];

  const activeLangObj = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  return (
    <header id="top" className="relative bg-[#0B2249] text-white">
      <nav className="sticky top-0 z-40 border-b border-white/10 bg-[#0B2249]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-8">
          <div className="flex items-center gap-6 lg:gap-8">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("top");
              }}
              className="flex shrink-0 items-center"
            >
              <SquareMedtechNavbarLogo className="h-7 w-auto sm:h-8" />
            </a>

            <ul className="hidden items-center gap-5 lg:flex">
              {navItems.map((item, i) => (
                <li key={i} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => onNavigate(item.target)}
                    className={`inline-flex items-center gap-1 whitespace-nowrap text-[13px] font-semibold tracking-wide transition ${
                      item.active ? "text-white" : "text-slate-200 hover:text-sky-300"
                    }`}
                  >
                    {item.label}
                    {item.dropdown && (
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative flex items-center gap-2.5">
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangMenu(!langMenu)}
                aria-expanded={langMenu}
                className="touch-manipulation inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:border-sky-300 hover:bg-white/15"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                <span>{activeLangObj.short}</span>
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  style={{ transform: langMenu ? "rotate(180deg)" : "none", transition: "transform 200ms" }}
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              {langMenu && (
                <div className="absolute right-0 mt-2 w-44 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 text-[#0B2249] shadow-xl">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => {
                        setLang(l.code);
                        setLangMenu(false);
                      }}
                      className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs font-bold transition ${
                        lang === l.code
                          ? "bg-[#EFF6FF] text-[#1557C0]"
                          : "text-[#0B2249] hover:bg-slate-50"
                      }`}
                    >
                      <span>{l.label}</span>
                      {lang === l.code && <span className="h-2 w-2 rounded-full bg-[#1557C0]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileMenu(!mobileMenu)}
              aria-label="Toggle Menu"
              className="grid h-8 w-8 place-items-center rounded-lg border border-white/15 bg-white/10 text-white lg:hidden"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                {mobileMenu ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {mobileMenu && (
          <div className="border-t border-white/10 bg-[#081A38] px-4 py-3 lg:hidden">
            <ul className="grid grid-cols-2 gap-2">
              {navItems.map((item, i) => (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(item.target);
                      setMobileMenu(false);
                    }}
                    className="w-full rounded-lg px-3 py-1.5 text-left text-xs font-bold text-slate-100 hover:bg-white/10"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>

      <div className="bg-[#0B2249] px-4 py-6 sm:px-8 sm:py-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[40px]">
            {t.heroTitle}
          </h1>
          <p className="mx-auto mt-2.5 max-w-2xl text-xs font-medium leading-relaxed text-slate-200 sm:text-sm">
            {t.heroSub}
          </p>
        </div>
      </div>
    </header>
  );
}

/* ---------- 2. Clinical & Engineering Foundation ---------- */
function TeamFoundationSection({ t }) {
  const ref = useRef(null);
  const inView = useInView(ref, 0.12);
  const [imgSrc, setImgSrc] = useState("/logos/img3.png");

  const handleImgFallback = () => {
    if (imgSrc === "/logos/img3.png") setImgSrc("/logos/img3.jpg");
    else if (imgSrc === "/logos/img3.jpg") setImgSrc("/logos/img3.jpeg");
  };

  return (
    <section id="team" ref={ref} className="bg-white px-4 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.35fr_0.95fr] lg:gap-8">
          <div>
            <span className="inline-block rounded-md bg-[#EFF6FF] px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1557C0]">
              {t.teamBadge}
            </span>
            <h2 className="mt-2 text-xl font-extrabold tracking-tight text-[#0B2249] sm:text-3xl">
              {t.teamTitle}
            </h2>
            <p className="mt-2 text-sm font-medium leading-relaxed text-[#334155] sm:text-[15px]">
              {t.teamIntro}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {t.specialties.map((group, colIdx) => (
                <div
                  key={colIdx}
                  style={{ animationDelay: `${colIdx * 120}ms` }}
                  className={`${
                    inView ? "soft-slide-up" : "opacity-0"
                  } rounded-2xl bg-[#F1F5FB] px-5 py-3 transition-all duration-300 hover:shadow-[0_10px_24px_-14px_rgba(11,34,73,0.2)]`}
                >
                  {group.map((spec, rowIdx) => (
                    <div
                      key={spec}
                      className={`flex items-center gap-2.5 py-2.5 ${
                        rowIdx < group.length - 1 ? "border-b border-white" : ""
                      }`}
                    >
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[#1557C0]" />
                      <span className="text-sm font-extrabold leading-snug text-[#0B2249] sm:text-[15px]">
                        {spec}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs font-medium leading-relaxed text-[#334155] sm:text-sm">
              {t.teamClosing}
            </p>
          </div>

          <div
            style={{ animationDelay: "180ms" }}
            className={`${inView ? "soft-slide-up" : "opacity-0"} relative`}
          >
            <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] shadow-[0_18px_38px_-16px_rgba(11,34,73,0.24)]">
              <img
                src={imgSrc}
                onError={handleImgFallback}
                alt="SQUARE MEDTECH Multidisciplinary Clinical Team"
                className="h-full max-h-[370px] w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. Ecosystem Radial Orbit Diagram ---------- */
function EcosystemOrbitDiagram({ t }) {
  const ref = useRef(null);
  const inView = useInView(ref, 0.14);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const timer = setInterval(() => {
      setStep((prev) => {
        if (prev >= 5) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 500);
    return () => clearInterval(timer);
  }, [inView]);

  const replayFlow = () => {
    setStep(0);
    setTimeout(() => setStep(1), 120);
    setTimeout(() => setStep(2), 620);
    setTimeout(() => setStep(3), 1120);
    setTimeout(() => setStep(4), 1620);
    setTimeout(() => setStep(5), 2120);
  };

  const orbitBranches = [
    { y: 45, xStart: 26.6, yEnd: 42, color: "#8B1E9B" },
    { y: 130, xStart: 92.5, yEnd: 128, color: "#5246D8" },
    { y: 215, xStart: 110.0, yEnd: 215, color: "#0A84C6" },
    { y: 300, xStart: 92.5, yEnd: 302, color: "#D9820B" },
    { y: 385, xStart: 26.6, yEnd: 388, color: "#62A614" },
  ];

  return (
    <section id="ecosystem" ref={ref} className="bg-[#F8FAFC] px-4 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="inline-block rounded-md bg-[#EFF6FF] px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1557C0]">
              {t.ecoBadge}
            </span>
            <h2 className="mt-1.5 text-xl font-extrabold tracking-tight text-[#0B2249] sm:text-3xl">
              {t.ecoTitle}
            </h2>
            <p className="mt-1 text-xs font-medium text-[#334155] sm:text-sm">
              {t.ecoSub}
            </p>
          </div>

          <button
            type="button"
            onClick={replayFlow}
            className="touch-manipulation inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#0B2249] shadow-2xs transition hover:border-[#1557C0] hover:text-[#1557C0]"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            {t.replayOrbit}
          </button>
        </div>

        <div className="mt-6 flex flex-col items-center justify-center gap-6 lg:flex-row lg:items-center lg:gap-0">
          <div className="relative flex shrink-0 items-center justify-center">
            <div className="relative z-10 grid h-48 w-48 place-items-center rounded-full border-2 border-[#E2E8F0] bg-white p-5 shadow-[0_18px_40px_-16px_rgba(11,34,73,0.22)] sm:h-56 sm:w-56">
              <svg viewBox="0 0 220 220" className="pointer-events-none absolute -inset-3 h-[calc(100%+24px)] w-[calc(100%+24px)]">
                <circle
                  cx="110"
                  cy="110"
                  r="102"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="3"
                  strokeDasharray="4 4"
                />
                <circle
                  cx="110"
                  cy="110"
                  r="102"
                  fill="none"
                  stroke="url(#orbitMultiGrad)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray="640"
                  strokeDashoffset={640 - (640 * step) / 5}
                  transform="rotate(-90 110 110)"
                  style={{ transition: "stroke-dashoffset 600ms cubic-bezier(.22,1,.36,1)" }}
                />
                <defs>
                  <linearGradient id="orbitMultiGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#8B1E9B" />
                    <stop offset="30%" stopColor="#5246D8" />
                    <stop offset="55%" stopColor="#0A84C6" />
                    <stop offset="80%" stopColor="#D9820B" />
                    <stop offset="100%" stopColor="#62A614" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="flex flex-col items-center text-center">
                <span className="mb-1.5 rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#1557C0]">
                  {t.parentHub}
                </span>
                <img
                  src="/logos/square-medtech.png"
                  alt="SQUARE MEDTECH"
                  className="w-36 sm:w-44 object-contain"
                />
                <span className="mt-2 text-[11px] font-semibold leading-tight text-[#475569]">
                  {t.parentHubSub}
                </span>
              </div>
            </div>

            <svg
              viewBox="0 0 155 430"
              className="-ml-6 hidden h-[430px] w-[155px] shrink-0 lg:block"
              aria-hidden="true"
            >
              <path
                d="M -26.1 15 A 215 215 0 0 1 -26.1 415"
                fill="none"
                stroke="#0B2249"
                strokeWidth="2.2"
                strokeDasharray="520"
                strokeDashoffset={step > 0 ? 0 : 520}
                style={{ transition: "stroke-dashoffset 850ms ease-out" }}
              />

              {orbitBranches.map((branch, idx) => {
                const active = idx < step;
                return (
                  <g key={branch.y}>
                    <line
                      x1={branch.xStart}
                      y1={branch.y}
                      x2="153"
                      y2={branch.yEnd}
                      stroke={branch.color}
                      strokeWidth="2.4"
                      strokeDasharray="140"
                      strokeDashoffset={active ? 0 : 140}
                      style={{ transition: "stroke-dashoffset 500ms ease-out" }}
                    />
                    <circle
                      cx={branch.xStart}
                      cy={branch.y}
                      r={active ? "6.5" : "0"}
                      fill="#FFFFFF"
                      stroke={branch.color}
                      strokeWidth="3.2"
                      style={{ transition: "r 350ms cubic-bezier(.34,1.5,.64,1)" }}
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="flex w-full max-w-[690px] flex-col gap-3">
            {SUBSIDIARIES.map((sub, idx) => {
              const visible = idx < step;
              return (
                <div
                  key={sub.id}
                  onClick={() => setStep(Math.max(step, idx + 1))}
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateX(0)" : "translateX(-22px)",
                    background: sub.cardBg,
                    borderColor: sub.borderColor,
                    borderLeftColor: sub.color,
                    transition: "opacity 480ms ease, transform 560ms cubic-bezier(.22,1.25,.36,1)",
                  }}
                  className="flex flex-col items-center gap-2 rounded-3xl border border-l-[6px] px-3.5 py-3 text-center shadow-[0_8px_20px_-14px_rgba(11,34,73,0.18)] sm:flex-row sm:items-center sm:gap-3 sm:rounded-full sm:pl-2.5 sm:pr-5 sm:py-2.5 sm:text-left"
                >
                  <div className="flex items-center justify-center gap-2.5 sm:w-[318px] sm:shrink-0 sm:justify-start">
                    <span
                      style={{ backgroundColor: sub.color, color: "#FFFFFF" }}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-extrabold shadow-2xs"
                    >
                      {sub.num}
                    </span>
                    <AutoTrimmedLogo
                      src={sub.logo}
                      alt={sub.name}
                      boxClass={sub.boxClass}
                      wideScale={sub.wideScale}
                    />
                  </div>

                  <div className="flex w-full items-center justify-center gap-2 border-t border-slate-300/60 pt-1.5 sm:w-auto sm:justify-start sm:border-l sm:border-t-0 sm:border-slate-300/80 sm:pl-3.5 sm:pt-0">
                    <span
                      style={{ backgroundColor: sub.color }}
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                    />
                    <p className="text-center text-xs font-extrabold leading-snug text-[#0B2249] sm:text-left sm:text-[12.5px]">
                      {t.subDesc[sub.id]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. SQUARE MEDTRUST Two Core Wing Cards ---------- */
function MedtrustCoreWings({ t, onExploreDoctors }) {
  return (
    <section className="bg-white px-4 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <span className="inline-block rounded-full bg-[#EFF6FF] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1557C0]">
            {t.wingsBadge}
          </span>
          <h2 className="mt-2 text-xl font-extrabold tracking-tight text-[#0B2249] sm:text-3xl">
            {t.wingsTitle}
          </h2>
          <p className="mt-1.5 max-w-2xl text-xs font-medium text-[#475569] sm:text-sm">
            {t.wingsSub}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-5">
          <div className="flex flex-col justify-between rounded-2xl bg-[#1557C0] p-6 text-white shadow-[0_14px_30px_-14px_rgba(21,87,192,0.5)] sm:p-7">
            <div className="flex items-start gap-4">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/50 bg-white/10">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.5-7 10-7 10z" />
                  <path d="M12 8v6M9 11h6" />
                </svg>
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-200">
                  {t.wing1Tag}
                </span>
                <h3 className="mt-1 text-lg font-extrabold sm:text-xl">
                  {t.wing1Title}
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-xs font-medium leading-relaxed text-white/95 sm:text-sm">
                  {t.wing1Bullets.map((b, i) => (
                    <li key={i}>• {b}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <a
                href="https://www.squaremedtrust.com"
                target="_blank"
                rel="noreferrer"
                className="touch-manipulation inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#1557C0] shadow-xs transition hover:bg-sky-50"
              >
                {t.wing1Btn}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-[#0E8388] p-6 text-white shadow-[0_14px_30px_-14px_rgba(14,131,136,0.5)] sm:p-7">
            <div className="flex items-start gap-4">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/50 bg-white/10">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-teal-100">
                  {t.wing2Tag}
                </span>
                <h3 className="mt-1 text-lg font-extrabold sm:text-xl">
                  {t.wing2Title}
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-xs font-medium leading-relaxed text-white/95 sm:text-sm">
                  {t.wing2Bullets.map((b, i) => (
                    <li key={i}>• {b}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={onExploreDoctors}
                className="touch-manipulation inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#0E8388] shadow-xs transition hover:bg-teal-50"
              >
                {t.wing2Btn}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. International Doctors Care ---------- */
function InternationalDoctorsCareSection({ t }) {
  const [activeTab, setActiveTab] = useState("A");
  const [selectedDuration, setSelectedDuration] = useState("1m");
  const [activeStepIdx, setActiveStepIdx] = useState(-1);

  const sectionRef = useRef(null);
  const flowRef = useRef(null);
  const discRef = useRef(null);

  const sectionInView = useInView(sectionRef, 0.14);
  const flowInView = useInView(flowRef, 0.25);
  const discInView = useInView(discRef, 0.15);

  useEffect(() => {
    if (activeTab !== "A" || !flowInView) return;
    setActiveStepIdx(0);
    let current = 0;
    const timer = setInterval(() => {
      current += 1;
      if (current > 5) {
        clearInterval(timer);
      } else {
        setActiveStepIdx(current);
      }
    }, 520);
    return () => clearInterval(timer);
  }, [activeTab, flowInView]);

  const replaySteps = () => {
    setActiveStepIdx(0);
    [1, 2, 3, 4, 5].forEach((n) => {
      setTimeout(() => setActiveStepIdx(n), n * 480);
    });
  };

  const pillarGraphics = {
    A: {
      accent: "#0E8388",
      softBg: "#F0FDFA",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      ),
    },
    B: {
      accent: "#5246D8",
      softBg: "#F3F2FF",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <path d="M9 3h6M10 3v6l-4 7a2 2 0 0 0 1.7 3h8.6a2 2 0 0 0 1.7-3l-4-7V3" />
          <path d="M8.5 14h7" />
        </svg>
      ),
    },
    C: {
      accent: "#0A84C6",
      softBg: "#EFF8FF",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          <path d="M8 7h8M8 11h6" />
        </svg>
      ),
    },
    D: {
      accent: "#D9820B",
      softBg: "#FFFBEB",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M7 20h10M12 16v4" />
          <path d="M7 10h2.5l1.5-2.5 2 5 1.5-2.5H17" />
        </svg>
      ),
    },
  };

  const tabTheme = pillarGraphics[activeTab];
  const currentDurationObj =
    t.tabA.durations.find((d) => d.id === selectedDuration) || t.tabA.durations[3];
  const flowProgressPct = activeStepIdx <= 0 ? 0 : Math.min(100, (activeStepIdx / 5) * 100);

  return (
    <section
      id="doctors-care"
      ref={sectionRef}
      className="bg-[#F8FAFC] px-4 py-8 sm:px-8 sm:py-11"
      style={{ scrollMarginTop: 64 }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#99F6E4] bg-[#F0FDFA] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0E8388]">
            <span className="h-2 w-2 rounded-full bg-[#0E8388]" />
            {t.docCareBadge}
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0B2249] sm:text-3xl lg:text-[34px]">
            {t.docCareTitle}
          </h2>
          <p className="mt-1.5 max-w-3xl text-xs font-medium leading-relaxed text-[#475569] sm:text-sm">
            {t.docCareSub}
          </p>
        </div>

        {/* Architectural 4-Part Visual Connector Graphic (Reveals on Scroll) */}
        <div className="relative mb-3 hidden lg:block" aria-hidden="true">
          <div className="mx-auto grid max-w-[78%] grid-cols-4 items-center">
            {t.tabs.map((tab, idx) => {
              const gfx = pillarGraphics[tab.id];
              const isSelected = activeTab === tab.id;
              return (
                <div key={tab.id} className="relative flex flex-col items-center">
                  {idx < 3 && (
                    <div className="absolute left-1/2 top-[13px] h-[2px] w-full bg-slate-200">
                      <div
                        style={{
                          width: sectionInView ? "100%" : "0%",
                          transition: `width 650ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 180 + 150}ms`,
                          background: `linear-gradient(90deg, ${gfx.accent}, ${
                            pillarGraphics[t.tabs[idx + 1].id].accent
                          })`,
                        }}
                        className="h-full"
                      />
                    </div>
                  )}

                  <div
                    style={{
                      opacity: sectionInView ? 1 : 0,
                      transform: sectionInView ? "translateY(0)" : "translateY(-8px)",
                      transition: `all 450ms ease ${idx * 140}ms`,
                      borderColor: isSelected ? gfx.accent : "#CBD5E1",
                      backgroundColor: isSelected ? gfx.accent : "#FFFFFF",
                      color: isSelected ? "#FFFFFF" : gfx.accent,
                    }}
                    className="relative z-10 flex h-7 items-center gap-1.5 rounded-md border px-2.5 text-[10px] font-extrabold tracking-wider shadow-2xs"
                  >
                    <span>PART {tab.code}</span>
                  </div>

                  <div
                    style={{
                      height: sectionInView ? "12px" : "0px",
                      backgroundColor: isSelected ? gfx.accent : "#CBD5E1",
                      transition: `height 350ms ease ${idx * 140 + 200}ms`,
                    }}
                    className="w-[2px]"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* 4 Illustrated Pillar Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {t.tabs.map((tab, idx) => {
            const isActive = activeTab === tab.id;
            const gfx = pillarGraphics[tab.id];

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                style={{
                  opacity: sectionInView ? 1 : 0,
                  transform: sectionInView ? "translateY(0)" : "translateY(18px)",
                  transitionDelay: `${idx * 110}ms`,
                  borderColor: isActive ? gfx.accent : "#E2E8F0",
                  borderTopColor: gfx.accent,
                  background: isActive
                    ? `linear-gradient(180deg, ${gfx.softBg} 0%, #FFFFFF 100%)`
                    : "#FFFFFF",
                  boxShadow: isActive ? `0 14px 28px -14px ${gfx.accent}55` : "0 4px 12px -8px rgba(11,34,73,0.12)",
                }}
                className="group touch-manipulation relative flex items-center gap-3.5 rounded-2xl border border-t-[3px] px-4 py-3.5 text-left transition-all duration-500 hover:-translate-y-0.5"
              >
                <div
                  style={{
                    backgroundColor: isActive ? gfx.accent : gfx.softBg,
                    color: isActive ? "#FFFFFF" : gfx.accent,
                  }}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-all duration-300"
                >
                  {gfx.icon}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span
                      style={{ color: gfx.accent }}
                      className="text-[10px] font-extrabold uppercase tracking-wider"
                    >
                      {tab.code}
                    </span>
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={isActive ? gfx.accent : "#94A3B8"}
                      strokeWidth="2.4"
                      className={`transition-transform duration-300 ${isActive ? "translate-x-0.5" : "group-hover:translate-x-0.5"}`}
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                  <div className="truncate text-xs font-extrabold text-[#0B2249] sm:text-sm">
                    {tab.title}
                  </div>
                  <div className="truncate text-[11px] font-semibold text-[#64748B]">
                    {tab.sub}
                  </div>
                </div>

                {isActive && (
                  <span
                    style={{ backgroundColor: gfx.accent }}
                    className="absolute bottom-0 left-4 right-4 h-1 rounded-t-full"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Animated Content Panel */}
        <div
          key={activeTab}
          className="tab-fade-in mt-5 rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-[0_14px_34px_-18px_rgba(11,34,73,0.18)] sm:p-7"
        >
          {/* ================= PILLAR 01: DOCTORS TRAINING ================= */}
          {activeTab === "A" && (
            <div>
              <div className="grid grid-cols-1 gap-5 border-b border-slate-100 pb-6 lg:grid-cols-[1.12fr_0.88fr]">
                <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F1F5FB] p-5">
                  <div>
                    <span
                      style={{ backgroundColor: "#FFFFFF", color: tabTheme.accent }}
                      className="inline-block rounded-md border border-[#99F6E4] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider"
                    >
                      {t.tabA.tag}
                    </span>
                    <h3 className="mt-2.5 text-xl font-extrabold text-[#0B2249] sm:text-2xl">
                      {t.tabA.heading}
                    </h3>
                    <p className="mt-2 text-xs font-medium leading-relaxed text-[#334155] sm:text-sm">
                      {t.tabA.desc}
                    </p>

                    <ul className="mt-3.5 space-y-1.5 border-t border-white pt-3">
                      {t.tabA.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs font-bold text-[#0B2249]">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1557C0]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-2.5">
                    {t.tabA.stats.map((st, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col items-center justify-center rounded-xl border border-white bg-white px-2.5 py-2.5 text-center shadow-2xs"
                      >
                        <span className="text-lg font-extrabold text-[#0E8388] sm:text-xl">
                          {st.num}
                        </span>
                        <span className="mt-0.5 text-[10px] font-bold leading-tight text-[#0B2249] sm:text-[11px]">
                          {st.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F1F5FB] p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="whitespace-nowrap text-xs font-extrabold uppercase tracking-wider text-[#0B2249]">
                        ⏱ {t.tabA.durLabel}
                      </span>
                      <span className="shrink-0 whitespace-nowrap rounded-full bg-white px-2.5 py-0.5 text-[10px] font-extrabold text-[#1557C0] shadow-2xs">
                        8 Pathways
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2">
                      {t.tabA.durations.map((dur, idx) => {
                        const active = selectedDuration === dur.id;
                        const rowIndex = Math.floor(idx / 2);
                        return (
                          <button
                            key={dur.id}
                            type="button"
                            onClick={() => setSelectedDuration(dur.id)}
                            style={{ animationDelay: `${rowIndex * 85}ms` }}
                            className={`wave-top-down touch-manipulation relative flex items-center justify-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-extrabold transition-all duration-300 sm:text-xs ${
                              active
                                ? "border-[#1557C0] bg-[#1557C0] text-white shadow-[0_6px_14px_-4px_rgba(21,87,192,0.55)]"
                                : "border-white bg-white text-[#0B2249] hover:border-[#1557C0] hover:text-[#1557C0]"
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full transition-colors ${
                                active ? "bg-white animate-ping" : "bg-[#1557C0]/60"
                              }`}
                            />
                            <span>{dur.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div
                    key={currentDurationObj.id}
                    className="duration-pill-pop mt-3.5 rounded-xl border border-white bg-white px-3.5 py-2.5 shadow-2xs"
                  >
                    <div className="text-xs font-extrabold text-[#1557C0]">
                      {currentDurationObj.label} — {currentDurationObj.format}
                    </div>
                    <p className="mt-1 text-[11px] font-medium leading-relaxed text-[#475569]">
                      {t.tabA.durNote}
                    </p>
                  </div>
                </div>
              </div>

              {/* 6-Step Connected Enrollment Pipeline */}
              <div ref={flowRef} className="mt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#1557C0] sm:text-sm">
                    {t.tabA.pathwayTitle}
                  </h4>
                  <button
                    type="button"
                    onClick={replaySteps}
                    className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 text-[11px] font-bold text-[#0B2249] transition hover:border-[#0E8388] hover:text-[#0E8388]"
                  >
                    ↻ Replay Steps
                  </button>
                </div>

                <div className="relative mt-4">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[8%] right-[8%] top-[28px] hidden h-[3px] rounded-full bg-slate-200 lg:block"
                  >
                    <div
                      style={{
                        width: `${flowProgressPct}%`,
                        transition: "width 520ms cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                      className="h-full rounded-full bg-gradient-to-r from-[#1557C0] via-[#0E8388] to-[#0E8388]"
                    />
                  </div>

                  <div className="relative grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-6">
                    {t.tabA.steps.map((st, idx) => {
                      const reached = idx <= activeStepIdx;
                      const isCurrent = idx === activeStepIdx;
                      return (
                        <div key={st.n} className="relative flex flex-col">
                          <div
                            onClick={() => setActiveStepIdx(idx)}
                            className={`cursor-pointer relative flex-1 rounded-2xl border p-3.5 transition-all duration-500 ${
                              isCurrent
                                ? "-translate-y-1.5 border-[#0E8388] bg-gradient-to-b from-[#F0FDFA] to-white shadow-[0_14px_26px_-12px_rgba(14,131,136,0.55)]"
                                : reached
                                ? "border-[#99F6E4] bg-white shadow-[0_8px_18px_-14px_rgba(11,34,73,0.18)]"
                                : "border-slate-200 bg-[#F8FAFC] opacity-60"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span
                                className={`relative z-10 grid h-7 w-7 place-items-center rounded-full text-[11px] font-extrabold transition-all duration-300 ${
                                  isCurrent
                                    ? "bg-[#0E8388] text-white ring-4 ring-[#0E8388]/25 scale-110"
                                    : reached
                                    ? "bg-[#1557C0] text-white"
                                    : "bg-slate-200 text-slate-600"
                                }`}
                              >
                                {st.n}
                              </span>

                              {reached && (
                                <span className="rounded-full bg-[#F0FDFA] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#0E8388]">
                                  {idx === 5 && activeStepIdx >= 5 ? "Certified" : `Step ${idx + 1}`}
                                </span>
                              )}
                            </div>

                            <div className="mt-2.5 text-xs font-extrabold text-[#0B2249]">
                              {st.t}
                            </div>
                            <p className="mt-1 text-[11px] font-medium leading-snug text-[#475569]">
                              {st.d}
                            </p>
                          </div>

                          {idx < 5 && (
                            <div
                              aria-hidden="true"
                              className={`pointer-events-none absolute -right-3 top-[20px] z-20 hidden h-5 w-5 place-items-center rounded-full border text-[10px] font-extrabold transition-all duration-300 lg:grid ${
                                idx < activeStepIdx
                                  ? "border-[#0E8388] bg-[#0E8388] text-white shadow-xs"
                                  : "border-slate-200 bg-white text-slate-400"
                              }`}
                            >
                              ›
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 30 Clinical Disciplines Covered */}
              <div ref={discRef} className="mt-6 rounded-2xl border border-[#CBD5E1] bg-[#F1F5FB] p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white pb-3">
                  <h4 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0B2249] sm:text-sm">
                    <span className="grid h-6 w-6 place-items-center rounded-lg bg-[#1557C0] text-white">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                        <path d="M12 2v20M2 12h20" />
                      </svg>
                    </span>
                    {t.tabA.discTitle}
                  </h4>
                  <span className="whitespace-nowrap rounded-full bg-[#1557C0] px-3 py-0.5 text-[11px] font-extrabold text-white">
                    {t.tabA.disciplines.length} Specialties
                  </span>
                </div>

                <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                  {t.tabA.disciplines.map((disc, i) => {
                    const gfx = SPECIALTY_ICONS[i] || SPECIALTY_ICONS[0];
                    return (
                      <div
                        key={i}
                        style={{ animationDelay: `${(i % 10) * 50}ms` }}
                        className={`${
                          discInView ? "disc-wave-in" : "opacity-0"
                        } group flex items-center gap-2.5 rounded-xl border border-white bg-white px-3 py-2 text-[11px] font-bold text-[#0B2249] shadow-2xs transition-all duration-250 hover:-translate-y-0.5 hover:border-[#1557C0] hover:shadow-[0_10px_20px_-12px_rgba(21,87,192,0.45)] sm:text-xs`}
                      >
                        <span
                          style={{ backgroundColor: gfx.bg, color: gfx.color }}
                          className="grid h-7 w-7 shrink-0 place-items-center rounded-lg transition-transform duration-250 group-hover:scale-110"
                        >
                          {gfx.svg}
                        </span>
                        <span className="truncate group-hover:text-[#1557C0]">{disc}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Single Primary CTA Button Only */}
              <div className="mt-6 flex items-center justify-end border-t border-slate-100 pt-4">
                <a
                  href={wa(
                    `Hello SQUARE MEDTRUST, I want to apply for the International Doctors Training Program (Preferred Duration: ${currentDurationObj.label}).`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0E8388] px-6 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#0B2249]"
                >
                  {t.tabA.ctaPrimary}
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          )}

          {/* ================= PILLAR 02: RESEARCH CONSULTING SERVICES ================= */}
          {activeTab === "B" && (
            <div>
              <div className="border-b border-slate-100 pb-5">
                <span
                  style={{ backgroundColor: tabTheme.softBg, color: tabTheme.accent }}
                  className="inline-block rounded-md px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider"
                >
                  {t.tabB.tag}
                </span>
                <h3 className="mt-2 text-xl font-extrabold text-[#0B2249] sm:text-2xl">
                  {t.tabB.heading}
                </h3>
                <p className="mt-1.5 max-w-4xl text-xs font-medium leading-relaxed text-[#334155] sm:text-sm">
                  {t.tabB.desc}
                </p>

                <div className="mt-3.5 flex flex-wrap gap-2">
                  {t.tabB.pillars.map((p, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#C7D2FE] bg-[#F3F2FF] px-3 py-1 text-[11px] font-extrabold text-[#5246D8]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#5246D8]" />
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
                {t.tabB.items.map((srv, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 border-l-4 border-l-[#5246D8] bg-[#F8FAFC] p-4 transition hover:border-[#5246D8] hover:bg-white"
                  >
                    <div className="text-xs font-extrabold text-[#0B2249] sm:text-sm">
                      {srv.title}
                    </div>
                    <p className="mt-1 text-[11px] font-medium leading-relaxed text-[#475569] sm:text-xs">
                      {srv.sub}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex justify-end border-t border-slate-100 pt-4">
                <a
                  href={wa("Hello SQUARE ADVISORY, I would like to inquire about Research Consulting Services.")}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#5246D8] px-5 py-2 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#0B2249]"
                >
                  {t.tabB.ctaPrimary}
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          )}

          {/* ================= PILLAR 03: RESEARCH JOURNAL ================= */}
          {activeTab === "C" && (
            <div>
              <div className="border-b border-slate-100 pb-5">
                <span
                  style={{ backgroundColor: tabTheme.softBg, color: tabTheme.accent }}
                  className="inline-block rounded-md px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider"
                >
                  {t.tabC.tag}
                </span>
                <h3 className="mt-2 text-xl font-extrabold text-[#0B2249] sm:text-2xl">
                  {t.tabC.heading}
                </h3>
                <p className="mt-1.5 max-w-4xl text-xs font-medium leading-relaxed text-[#334155] sm:text-sm">
                  {t.tabC.desc}
                </p>

                <div className="mt-3.5 flex flex-wrap gap-2">
                  {t.tabC.badges.map((b, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-[#EFF8FF] px-3 py-1 text-[11px] font-extrabold text-[#0A84C6]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0A84C6]" />
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              <h4 className="mt-5 text-xs font-extrabold uppercase tracking-wider text-[#0B2249] sm:text-sm">
                {t.tabC.pubTitle}
              </h4>

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {t.tabC.items.map((pub, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 border-t-[3px] border-t-[#0A84C6] bg-[#F8FAFC] p-4 transition hover:border-[#0A84C6] hover:bg-white"
                  >
                    <div className="text-xs font-extrabold text-[#0B2249] sm:text-sm">
                      {pub.title}
                    </div>
                    <p className="mt-1.5 text-[11px] font-medium leading-relaxed text-[#475569] sm:text-xs">
                      {pub.sub}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
                <a
                  href={wa("Hello JISMT Editorial Team, I have an inquiry regarding manuscript submission.")}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-[#0A84C6] px-4 py-2 text-xs font-extrabold text-[#0A84C6] transition hover:bg-[#EFF8FF]"
                >
                  {t.tabC.ctaSecondary}
                </a>
                <a
                  href="https://www.jnlsmt.org"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0A84C6] px-5 py-2 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#0B2249]"
                >
                  {t.tabC.ctaPrimary}
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <path d="M15 3h6v6" />
                    <path d="M10 14L21 3" />
                  </svg>
                </a>
              </div>
            </div>
          )}

          {/* ================= PILLAR 04: MEDICAL PRODUCT SOURCING SERVICE ================= */}
          {activeTab === "D" && (
            <div>
              <div className="border-b border-slate-100 pb-5">
                <span
                  style={{ backgroundColor: tabTheme.softBg, color: tabTheme.accent }}
                  className="inline-block rounded-md px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider"
                >
                  {t.tabD.tag}
                </span>
                <h3 className="mt-2 text-xl font-extrabold text-[#0B2249] sm:text-2xl">
                  {t.tabD.heading}
                </h3>
                <p className="mt-1.5 max-w-4xl text-xs font-medium leading-relaxed text-[#334155] sm:text-sm">
                  {t.tabD.desc}
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {t.tabD.items.map((cat, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 border-t-[3px] border-t-[#D9820B] bg-[#F8FAFC] p-4 transition hover:border-[#D9820B] hover:bg-white"
                  >
                    <div className="text-xs font-extrabold text-[#0B2249] sm:text-sm">
                      {cat.title}
                    </div>
                    <p className="mt-1.5 text-[11px] font-medium leading-relaxed text-[#475569] sm:text-xs">
                      {cat.sub}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex justify-end border-t border-slate-100 pt-4">
                <a
                  href={wa("Hello GREAT SQUARE, I would like to request a quote for Medical Product Sourcing.")}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#D9820B] px-5 py-2 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#0B2249]"
                >
                  {t.tabD.ctaPrimary}
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. Official Website Footer ---------- */
const OFFICIAL_WEBSITES = [
  { label: "www.squaremedtech.com", url: "https://www.squaremedtech.com" },
  { label: "www.squaremedtrust.com", url: "https://www.squaremedtrust.com" },
  { label: "www.squareadvisory.com", url: "https://www.squareadvisory.com" },
  { label: "www.jnlsmt.org", url: "https://www.jnlsmt.org" },
];

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    label: "Square MedTrust",
    url: "https://www.facebook.com/profile.php?id=61580150999977",
    icon: (
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#1877F2] text-white">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.29-1.73 1.76-1.73z" />
        </svg>
      </span>
    ),
  },
  {
    name: "YouTube",
    label: "@SQUAREMEDTRUST",
    url: "https://www.youtube.com/@SQUAREMEDTRUST",
    icon: (
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#FF0000] text-white">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      </span>
    ),
  },
  // Notun social media bar add korte chaile ekhane object add korun
];

function OfficialFooter({ t }) {
  return (
    <footer id="footer" className="relative overflow-hidden bg-[#0B2249] text-white">
      <svg
        viewBox="0 0 1440 460"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        aria-hidden="true"
      >
        {[260, 340, 420, 500, 580, 660, 740, 820].map((radius) => (
          <circle
            key={radius}
            cx="1320"
            cy="520"
            r={radius}
            fill="none"
            stroke="#3B82F6"
            strokeWidth="1.15"
          />
        ))}
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 py-11 sm:px-8 sm:py-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-[1.15fr_1.45fr_1fr_0.95fr]">
          {/* Column 1: Brand & About */}
          <div>
            <SquareMedtechNavbarLogo className="h-9 w-auto" />
            <p className="mt-4 text-xs font-extrabold uppercase leading-relaxed tracking-wider text-slate-200">
              SQUARE MEDICAL TECHNOLOGY (SHENZHEN) CO., LTD
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              {t.footerAbout}
            </p>
          </div>

          {/* Column 2: Offices & Contact */}
          <div>
            <h3 className="text-base font-extrabold text-white">{t.footerOffices}</h3>
            <ul className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-slate-200">
              <li className="flex items-center gap-2.5">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" className="shrink-0">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <a href="tel:+8619811976744" className="font-bold hover:text-sky-300">
                  +86 19811976744
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" className="shrink-0">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <a href="mailto:product@squaremedtech.com" className="font-bold hover:text-sky-300">
                  product@squaremedtech.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" className="mt-0.5 shrink-0">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>
                  <strong className="text-white">{t.chinaLabel}</strong> {t.chinaAddr}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" className="mt-0.5 shrink-0">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>
                  <strong className="text-white">{t.dhakaLabel}</strong> {t.dhakaAddr}
                </span>
              </li>
            </ul>
          </div>

          {/* Column 3: Official Websites */}
          <div>
            <h3 className="text-base font-extrabold text-white">{t.footerWebsites}</h3>
            <ul className="mt-3.5 space-y-2.5 text-xs font-bold text-slate-200">
              {OFFICIAL_WEBSITES.map((site) => (
                <li key={site.url}>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 transition hover:text-sky-300"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="2"
                      className="shrink-0 transition-transform group-hover:scale-110"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                    <span className="group-hover:underline">{site.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Only Social Media Bars */}
          <div className="flex flex-col items-start gap-2.5 lg:pt-1">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.name}
                className="inline-flex w-full max-w-[230px] items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-slate-100 transition hover:border-sky-400/50 hover:bg-white/10 hover:text-white"
              >
                {item.icon}
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="relative border-t border-white/10 bg-[#081A38] px-4 py-3.5 text-xs text-slate-300 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
          <span>{t.copyright}</span>
          <a
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-bold text-sky-300 hover:underline"
          >
            <WaGlyph size={15} />
            <span>{t.waSupport}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    label: "Square MedTrust",
    url: "https://www.facebook.com/profile.php?id=61580150999977",
    icon: (
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#1877F2] text-white">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.29-1.73 1.76-1.73z" />
        </svg>
      </span>
    ),
  },
  {
    name: "YouTube",
    label: "@SQUAREMEDTRUST",
    url: "https://www.youtube.com/@SQUAREMEDTRUST",
    icon: (
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#FF0000] text-white">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      </span>
    ),
  },
  // Future-e LinkedIn/Instagram add korte chaile ekhane object add korun
];

function OfficialFooter({ t }) {
  return (
    <footer id="footer" className="relative overflow-hidden bg-[#0B2249] text-white">
      <svg
        viewBox="0 0 1440 460"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        aria-hidden="true"
      >
        {[260, 340, 420, 500, 580, 660, 740, 820].map((radius) => (
          <circle
            key={radius}
            cx="1320"
            cy="520"
            r={radius}
            fill="none"
            stroke="#3B82F6"
            strokeWidth="1.15"
          />
        ))}
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 py-11 sm:px-8 sm:py-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-[1.15fr_1.45fr_1fr_0.95fr]">
          {/* Column 1: Brand & About */}
          <div>
            <SquareMedtechNavbarLogo className="h-9 w-auto" />
            <p className="mt-4 text-xs font-extrabold uppercase leading-relaxed tracking-wider text-slate-200">
              SQUARE MEDICAL TECHNOLOGY (SHENZHEN) CO., LTD
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              {t.footerAbout}
            </p>
          </div>

          {/* Column 2: Offices & Contact */}
          <div>
            <h3 className="text-base font-extrabold text-white">{t.footerOffices}</h3>
            <ul className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-slate-200">
              <li className="flex items-center gap-2.5">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" className="shrink-0">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <a href="tel:+8619811976744" className="font-bold hover:text-sky-300">
                  +86 19811976744
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" className="shrink-0">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <a href="mailto:product@squaremedtech.com" className="font-bold hover:text-sky-300">
                  product@squaremedtech.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" className="mt-0.5 shrink-0">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>
                  <strong className="text-white">{t.chinaLabel}</strong> {t.chinaAddr}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" className="mt-0.5 shrink-0">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>
                  <strong className="text-white">{t.dhakaLabel}</strong> {t.dhakaAddr}
                </span>
              </li>
            </ul>
          </div>

          {/* Column 3: Official Websites */}
          <div>
            <h3 className="text-base font-extrabold text-white">{t.footerWebsites}</h3>
            <ul className="mt-3.5 space-y-2.5 text-xs font-bold text-slate-200">
              {OFFICIAL_WEBSITES.map((site) => (
                <li key={site.url}>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 transition hover:text-sky-300"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="2"
                      className="shrink-0 transition-transform group-hover:scale-110"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                    <span className="group-hover:underline">{site.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect With Us (Social Media & YouTube) */}
          <div>
            <h3 className="text-base font-extrabold text-white">Connect With Us</h3>
            <ul className="mt-3.5 space-y-3 text-xs font-bold text-slate-200">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 transition hover:text-sky-300"
                  >
                    <span className="transition-transform group-hover:scale-110">
                      {item.icon}
                    </span>
                    <div>
                      <span className="block text-[11px] font-normal text-slate-400">
                        {item.name}
                      </span>
                      <span className="group-hover:underline">{item.label}</span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="relative border-t border-white/10 bg-[#081A38] px-4 py-3.5 text-xs text-slate-300 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
          <span>{t.copyright}</span>
          <a
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-bold text-sky-300 hover:underline"
          >
            <WaGlyph size={15} />
            <span>{t.waSupport}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
const SOCIAL_LINKS = [
  {
    name: "Facebook",
    label: "Square MedTrust",
    url: "https://www.facebook.com/profile.php?id=61580150999977",
    icon: (
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#1877F2] text-white">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.29-1.73 1.76-1.73z" />
        </svg>
      </span>
    ),
  },
  {
    name: "YouTube",
    label: "@SQUAREMEDTRUST",
    url: "https://www.youtube.com/@SQUAREMEDTRUST",
    icon: (
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#FF0000] text-white">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      </span>
    ),
  },
  // Notun social link add korte chaile nicher moto ekta object add korun:
  // {
  //   name: "LinkedIn",
  //   label: "Square MedTech",
  //   url: "https://www.linkedin.com/company/...",
  //   icon: <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#0A66C2] text-white">...</span>,
  // },
];

function OfficialFooter({ t }) {
  const [emailInput, setEmailInput] = useState("");

  return (
    <footer id="footer" className="relative overflow-hidden bg-[#0B2249] text-white">
      <svg
        viewBox="0 0 1440 460"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        aria-hidden="true"
      >
        {[260, 340, 420, 500, 580, 660, 740, 820].map((radius) => (
          <circle
            key={radius}
            cx="1320"
            cy="520"
            r={radius}
            fill="none"
            stroke="#3B82F6"
            strokeWidth="1.15"
          />
        ))}
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 py-11 sm:px-8 sm:py-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-[1.05fr_1.3fr_0.95fr_1.2fr]">
          {/* Column 1: Brand & About */}
          <div>
            <SquareMedtechNavbarLogo className="h-9 w-auto" />
            <p className="mt-4 text-xs font-extrabold uppercase leading-relaxed tracking-wider text-slate-200">
              SQUARE MEDICAL TECHNOLOGY (SHENZHEN) CO., LTD
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              {t.footerAbout}
            </p>
          </div>

          {/* Column 2: Offices & Contact */}
          <div>
            <h3 className="text-base font-extrabold text-white">{t.footerOffices}</h3>
            <ul className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-slate-200">
              <li className="flex items-center gap-2.5">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" className="shrink-0">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <a href="tel:+8619811976744" className="font-bold hover:text-sky-300">
                  +86 19811976744
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" className="shrink-0">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <a href="mailto:product@squaremedtech.com" className="font-bold hover:text-sky-300">
                  product@squaremedtech.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" className="mt-0.5 shrink-0">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>
                  <strong className="text-white">{t.chinaLabel}</strong> {t.chinaAddr}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" className="mt-0.5 shrink-0">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>
                  <strong className="text-white">{t.dhakaLabel}</strong> {t.dhakaAddr}
                </span>
              </li>
            </ul>
          </div>

          {/* Column 3: Official Websites with Icons */}
          <div>
            <h3 className="text-base font-extrabold text-white">{t.footerWebsites}</h3>
            <ul className="mt-3.5 space-y-2.5 text-xs font-bold text-slate-200">
              {OFFICIAL_WEBSITES.map((site) => (
                <li key={site.url}>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 transition hover:text-sky-300"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="2"
                      className="shrink-0 transition-transform group-hover:scale-110"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                    <span className="group-hover:underline">{site.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Quick Inquiry & Social Media Links */}
          <div>
            <h3 className="text-base font-extrabold text-white">{t.footerReady}</h3>
            <p className="mt-3 text-xs leading-relaxed text-slate-200">
              {t.footerReadySub}
            </p>
            <div className="mt-4 flex items-center rounded-full border border-white/25 bg-white/5 p-1">
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder={t.emailPlaceholder}
                className="w-full bg-transparent px-3.5 py-1.5 text-xs text-white placeholder-slate-300 focus:outline-none"
              />
              <a
                href={wa(
                  emailInput.trim()
                    ? `Hello SQUARE MEDTRUST, my contact/inquiry is: ${emailInput.trim()}`
                    : "Hello SQUARE MEDTRUST, I would like to connect with your medical team."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-full bg-[#1557C0] px-4 py-2 text-xs font-extrabold text-white transition hover:bg-sky-500"
              >
                {t.contactBtn}
              </a>
            </div>

            {/* Social Media Links (Facebook, YouTube & future links) */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-bold text-slate-100 transition hover:border-sky-400/50 hover:bg-white/10 hover:text-white"
                >
                  {item.icon}
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="relative border-t border-white/10 bg-[#081A38] px-4 py-3.5 text-xs text-slate-300 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
          <span>{t.copyright}</span>
          <a
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-bold text-sky-300 hover:underline"
          >
            <WaGlyph size={15} />
            <span>{t.waSupport}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
/* ---------- Main App ---------- */
export default function App() {
  const [lang, setLang] = useState("EN");
  const t = TRANSLATIONS[lang] || TRANSLATIONS.EN;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      dir={lang === "AR" ? "rtl" : "ltr"}
      className="min-h-screen overflow-x-hidden bg-white text-[#0B2249]"
      style={{ fontFamily: "'Manrope', system-ui, sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');

        @keyframes softSlideUp {
          0% { opacity: 0; transform: translateY(16px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .soft-slide-up {
          opacity: 0;
          animation: softSlideUp 560ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes tabFadeIn {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .tab-fade-in {
          animation: tabFadeIn 380ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes waveTopDown {
          0% { opacity: 0; transform: translateY(-14px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .wave-top-down {
          opacity: 0;
          animation: waveTopDown 440ms cubic-bezier(0.22, 1.25, 0.36, 1) forwards;
        }

        @keyframes durationPillPop {
          0% { opacity: 0; transform: scale(0.94); }
          100% { opacity: 1; transform: scale(1); }
        }
        .duration-pill-pop {
          animation: durationPillPop 280ms cubic-bezier(0.22, 1.3, 0.36, 1) forwards;
        }

        @keyframes ecgDoublePulse {
          0% { stroke-dashoffset: 1200; }
          100% { stroke-dashoffset: 0; }
        }
        .ecg-double-pulse {
          stroke-dasharray: 340 860;
          animation: ecgDoublePulse 3.6s linear infinite;
        }

        @keyframes discWaveIn {
          0% { opacity: 0; transform: translateY(12px) scale(0.96); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .disc-wave-in {
          opacity: 0;
          animation: discWaveIn 420ms cubic-bezier(0.22, 1.2, 0.36, 1) forwards;
        }
      `}</style>

      <NavbarAndHero lang={lang} setLang={setLang} t={t} onNavigate={scrollToSection} />
      <TeamFoundationSection t={t} />
      <HeartbeatDivider bg="bg-white" />
      <EcosystemOrbitDiagram t={t} />
      <HeartbeatDivider bg="bg-[#F8FAFC]" />
      <MedtrustCoreWings t={t} onExploreDoctors={() => scrollToSection("doctors-care")} />
      <HeartbeatDivider bg="bg-white" />
      <InternationalDoctorsCareSection t={t} />
      <OfficialFooter t={t} />

      <a
        href={WA}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="touch-manipulation fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-4px_rgba(37,211,102,0.75)] ring-4 ring-white transition hover:scale-105 sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
      >
        <WaGlyph size={30} />
      </a>
    </div>
  );
}
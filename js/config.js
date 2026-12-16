/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION FILE (ملف إعدادات الموقع)
 * ----------------------------------------------------------------------------
 * عدّل هذا الملف فقط لتحديث بياناتك، روابط التواصل، المهارات، المشاريع،
 * الخبرات، وبطاقات الخزنة المقفلة.
 * ============================================================================
 */

export const SITE_CONFIG = {
  // Default language when visiting without ?lang= ("ar" or "en")
  defaultLanguage: "ar",

  // Personal Profile & Contact Details
  profile: {
    initials: {
      ar: "ع ح",
      en: "AA"
    },
    // Optional: set an image path like "assets/img/avatar.jpg" (leave "" to use the styled monogram)
    avatarUrl: "",
    name: {
      ar: "عبدالرحمن الحيدري",
      en: "Abdulrahman Alhaidari"
    },
    role: {
      ar: "تقنية المعلومات والشبكات | تقنية المعلومات الفندقية وأنظمة PMS | الأمن السيبراني | مراقبة SIEM | التوثيق التقني",
      en: "IT & Networking | Hospitality IT & PMS Operations | Cybersecurity Labs | SIEM & Security Monitoring | Technical Documentation"
    },
    tagline: {
      ar: "خريج تقنية المعلومات والشبكات، أجمع بين المعرفة العملية في البنية التحتية للشبكات والأمن السيبراني والخبرة الميدانية في تشغيل الفنادق وأنظمة PMS. جاهز لدعم شبكات الفنادق وأنظمتها التشغيلية، سريع التعلم في الأنظمة الجديدة، وملتزم بالتوثيق التقني المنظم.",
      en: "IT & Networking graduate combining hands-on networking and cybersecurity lab experience with direct hotel operations and PMS familiarity. Equipped to support hospitality IT infrastructure, network connectivity, and operational systems with rapid troubleshooting and structured documentation."
    },
    // Personal motto (shown in the hero card and footer)
    motto: {
      text: "Knowledge grows when shared. Keep others safe!",
      translation: {
        ar: "المعرفة تنمو بالمشاركة.. احمِ الآخرين!",
        en: ""
      }
    },
    location: {
      ar: "المدينة المنورة، المملكة العربية السعودية",
      en: "Medina, Saudi Arabia"
    },
    availability: {
      show: true,
      ar: "متاح لوظائف الشبكات وتقنية المعلومات (الفنادق والقطاع التقني)",
      en: "Open to Hospitality IT & Network Support Roles"
    },
    contact: {
      linkedin: "https://www.linkedin.com/in/a-alhaidari",
      email: "a.alhaidari1@outlook.com",
      // International format without + or spaces (leave "" to hide WhatsApp)
      whatsapp: "966533651847",
      // Used inside the "Save Contact" vCard (leave "" to omit)
      phoneDisplay: "+966 53 365 1847",
      github: "https://github.com/D1HM",
      website: ""
    }
  },

  // Quick highlights shown beside the hero card
  highlights: [
    {
      value: { ar: "دبلوم شبكات", en: "IT Diploma" },
      label: { ar: "تقنية المعلومات – الشبكات (TVTC، 2022)", en: "Information Technology – Networking (TVTC, 2022)" }
    },
    {
      value: { ar: "IT + فندقة", en: "IT + Hospitality" },
      label: { ar: "دمج الشبكات والأمن السيبراني مع خبرة أنظمة PMS الفندقية", en: "Networking & security paired with hotel PMS operations" }
    },
    {
      value: { ar: "3 مختبرات أمنية", en: "3 Security Labs" },
      label: { ar: "SIEM، مراقبة الشبكات، وهجمات Wi-Fi والدفاع", en: "SIEM, network monitoring & Wi-Fi attack/defense" }
    }
  ],

  summaryCards: {
    expertise: {
      title: { ar: "المهارات التقنية", en: "Technical Skills" },
      groups: [
        {
          title: { ar: "الشبكات والبنية التحتية", en: "Networking & Infrastructure" },
          tags: {
            ar: ["Routing & Switching", "Firewalls", "Structured Cabling", "LAN / WLAN", "TCP/IP", "SSH", "WireGuard VPN"],
            en: ["Routing & Switching", "Firewalls", "Structured Cabling", "LAN / WLAN", "TCP/IP", "SSH", "WireGuard VPN"]
          }
        },
        {
          title: { ar: "تقنية المعلومات الفندقية والدعم الفني", en: "Hospitality IT & Operations" },
          tags: {
            ar: ["أنظمة PMS الفندقية", "أنظمة POS ومطابقة المدفوعات", "الدعم الفني وحل الأعطال", "أمن شبكات الضيوف (Guest Wi-Fi)", "استمرارية الأنظمة التشغيلية"],
            en: ["Hotel PMS Operations", "POS & Payment Reconciliation", "IT Support & Troubleshooting", "Guest Wi-Fi Security", "Operational Continuity"]
          }
        },
        {
          title: { ar: "SIEM والمراقبة الأمنية", en: "SIEM & Security Monitoring" },
          tags: {
            ar: ["Wazuh", "Security Onion", "Sysmon", "Suricata", "Zeek", "Wireshark", "Kibana", "تحليل السجلات وملفات PCAP"],
            en: ["Wazuh", "Security Onion", "Sysmon", "Suricata", "Zeek", "Wireshark", "Kibana", "Log & PCAP Analysis"]
          }
        },
        {
          title: { ar: "الأنظمة والأطر والممارسات", en: "Systems & Frameworks" },
          tags: {
            ar: ["Windows", "Linux", "Kali Linux", "macOS", "VirtualBox", "VMware", "MITRE ATT&CK", "سير عمل SOC", "التوثيق التقني"],
            en: ["Windows", "Linux", "Kali Linux", "macOS", "VirtualBox", "VMware", "MITRE ATT&CK", "SOC Workflows", "Technical Documentation"]
          }
        }
      ]
    },
    quickFacts: {
      title: { ar: "نبذة سريعة", en: "Quick Profile" },
      items: [
        {
          icon: "network",
          ar: "إلمام عملي بأساسيات البنية التحتية للشبكات: Routing & Switching، إدارة Firewalls، وتجهيز Structured Cabling.",
          en: "Hands-on foundation in network infrastructure: Routing & Switching, Firewall administration, and Structured Cabling."
        },
        {
          icon: "briefcase",
          ar: "خبرة ميدانية مباشرة في بيئة الفنادق وأنظمة PMS ونقاط البيع، مما يسهل فهم احتياجات الأقسام التشغيلية ودعمها تقنياً بكفاءة.",
          en: "Direct hospitality background across PMS and POS environments, enabling responsive, business-aware IT support."
        },
        {
          icon: "sparkles",
          ar: "شغوف بالتقنية وسريع التأقلم؛ أستوعب الأنظمة الجديدة بسرعة وأوثّق الإعدادات والحلول بأسلوب تقني منظم.",
          en: "Passionate and adaptable; quick to master new platforms and maintain clear technical documentation."
        },
        {
          icon: "shield",
          ar: "الشهادات والوثائق الرسمية محفوظة في خزنة مشفّرة تُفتح برمز وصول خاص.",
          en: "Official certificates and records are kept in an encrypted vault that opens with an access passcode."
        }
      ]
    }
  },

  // Career timeline shown on the Overview tab (easy to read on mobile)
  timeline: [
    {
      icon: "briefcase",
      title: { ar: "الخبرة العملية", en: "Work Experience" },
      items: [
        {
          title: { ar: "كاشير مطعم (قسم المالية)", en: "Restaurant Cashier (Finance Department)" },
          org: { ar: "وورث ثروات", en: "Worth Tharawat" },
          period: { ar: "أكتوبر 2026 – حتى الآن", en: "Oct 2026 – Present" }
        },
        {
          title: { ar: "موظف استقبال", en: "Front Office Receptionist" },
          org: { ar: "منازل الفخامة الذهبية للفنادق، المدينة المنورة", en: "Golden Luxury Homes Hotel, Medina" },
          period: { ar: "فبراير 2026 – أكتوبر 2026 • سابقاً: فبراير 2024 – مايو 2025", en: "Feb 2026 – Oct 2026 • Previously: Feb 2024 – May 2025" }
        },
        {
          title: { ar: "أدوار بدوام كامل خلال الإجازات الدراسية", en: "Full-time roles during school breaks" },
          org: { ar: "شركة BTA السعودية (المطارات)، مول القارات، مركز ومخبز مندرين", en: "Saudi BTA Airports, Alqarrat Mall, Mandarin Food Center & Bakery" },
          period: { ar: "2017 – 2018", en: "2017 – 2018" }
        }
      ]
    },
    {
      icon: "graduation",
      title: { ar: "التعليم", en: "Education" },
      items: [
        {
          title: { ar: "دبلوم تقنية المعلومات – الشبكات", en: "Diploma of Information Technology – Networking" },
          org: { ar: "المؤسسة العامة للتدريب التقني والمهني (TVTC)", en: "Technical and Vocational Training Corporation (TVTC)" },
          period: { ar: "نوفمبر 2022", en: "Nov 2022" }
        },
        {
          title: { ar: "برنامج اللغة الإنجليزية", en: "English Language Program" },
          org: { ar: "جامعة كيب تاون (ELC)", en: "University of Cape Town (ELC)" },
          period: { ar: "يونيو 2025 – سبتمبر 2025", en: "Jun 2025 – Sep 2025" }
        }
      ]
    },
    {
      icon: "award",
      title: { ar: "الشهادات والدورات التدريبية", en: "Certifications & Training" },
      items: [
        {
          title: { ar: "أساسيات الشبكات المتقدمة والربط (CCNA R&S)", en: "CCNA R&S: Introduction & Connecting Networks" },
          org: { ar: "أكاديمية سيسكو للشبكات (Cisco Networking Academy)", en: "Cisco Networking Academy" },
          period: { ar: "أبريل 2020 ويونيو 2020", en: "Apr 2020 & Jun 2020" }
        },
        {
          title: { ar: "أساسيات الحاسب والأنظمة (IT Essentials & NDG Linux Essentials)", en: "IT Essentials & NDG Linux Essentials" },
          org: { ar: "أكاديمية سيسكو للشبكات (Cisco Networking Academy)", en: "Cisco Networking Academy" },
          period: { ar: "مايو 2020 ومارس 2021", en: "May 2020 & Mar 2021" }
        },
        {
          title: { ar: "أمن الشبكات وكشف أساليب المخترقين – دورة الأمن السيبراني الشاملة", en: "Network Security & Hackers Exposed – Complete Cyber Security Course" },
          org: { ar: "StationX", en: "StationX" },
          period: { ar: "نوفمبر 2020 (32.5 ساعة)", en: "Nov 2020 (32.5 hours)" }
        },
        {
          title: { ar: "عمليات الفنادق", en: "Hotel Operations" },
          org: { ar: "جامعة SHL عبر أكاديمية UN Tourism الإلكترونية", en: "SHL University via UN Tourism Online Academy" },
          period: { ar: "سبتمبر 2026", en: "Sep 2026" }
        },
        {
          title: { ar: "برنامج اللغة الإنجليزية", en: "English Language Program" },
          org: { ar: "المؤسسة العامة للتدريب التقني والمهني (TVTC)", en: "Technical and Vocational Training Corporation (TVTC)" },
          period: { ar: "مايو 2023 – سبتمبر 2023", en: "May 2023 – Sep 2023" }
        },
        {
          title: { ar: "الذكاء العاطفي – برنامج طريق المستقبل", en: "Emotional Intelligence – Future Road Program" },
          org: { ar: "مؤسسة مسك", en: "Misk Foundation" },
          period: { ar: "نوفمبر 2022 (ساعتان)", en: "Nov 2022 (2 hours)" }
        }
      ]
    }
  ],

  // Bilingual CV PDF files (keep these filenames when you replace the PDFs)
  cvFiles: {
    ar: {
      file: "Abdulrahman_Alhaidari_Technical_CV_AR.pdf",
      downloadName: "Abdulrahman_Alhaidari_Technical_CV_AR.pdf",
      label: { ar: "النسخة العربية", en: "Arabic Version" }
    },
    en: {
      file: "Abdulrahman_Alhaidari_Technical_CV_EN.pdf",
      downloadName: "Abdulrahman_Alhaidari_Technical_CV_EN.pdf",
      label: { ar: "النسخة الإنجليزية", en: "English Version" }
    }
  },

  // Public projects (visible to everyone). Put any public PDFs/images in projects/
  projectCategories: [
    { id: "all", ar: "الكل", en: "All" },
    { id: "labs", ar: "مختبرات أمنية", en: "Security Labs" },
    { id: "siem", ar: "SIEM والمراقبة", en: "SIEM & Monitoring" },
    { id: "awareness", ar: "توعية وورش عمل", en: "Awareness & Workshops" }
  ],

  projects: [
    {
      id: "security-onion-lab",
      category: "labs",
      year: { ar: "مستمر (v1.1)", en: "Ongoing (v1.1)" },
      icon: "activity",
      accent: "#0d9488",
      coverImage: "",
      title: {
        ar: "مختبر Security Onion لمراقبة الشبكات وتحليل ملفات PCAP",
        en: "Security Onion NSM & PCAP Forensics Lab"
      },
      summary: {
        ar: "إعداد Security Onion بوضعي Import وEval على VirtualBox، والتحقيق في ملفات PCAP لبرمجية AZORult الخبيثة.",
        en: "Deployed Security Onion (Import & Eval modes) on VirtualBox and investigated AZORult malware PCAPs."
      },
      details: {
        ar: "مختبر عملي مستمر التطوير لمراقبة أمن الشبكات (NSM) والتحقيق الجنائي في حركة الشبكة، مع دليل تقني عربي منظم.",
        en: "An ongoing hands-on lab for network security monitoring (NSM) and network traffic forensics, with a structured Arabic technical guide."
      },
      impact: {
        ar: [
          "إعداد Security Onion بوضعي Import وEval على VirtualBox مع شبكة NAT وبروتوكول SSH.",
          "التحقيق في ملفات PCAP لبرمجية AZORult باستخدام Suricata وZeek وHunt (OQL) وسير عمل SOC Case.",
          "كتابة دليل تقني عربي منظم يغطي الإعداد واستكشاف الأخطاء وتحليل السجلات."
        ],
        en: [
          "Deployed Security Onion (Import & Eval modes) on VirtualBox with NAT Network and SSH.",
          "Investigated AZORult malware PCAPs using Suricata, Zeek, Hunt (OQL), and SOC Case workflows.",
          "Authored a structured Arabic technical guide covering setup, troubleshooting, and log analysis."
        ]
      },
      tags: ["Security Onion", "Suricata", "Zeek", "Wireshark", "Kibana", "VirtualBox", "Linux", "VMware"],
      externalUrl: "https://canva.link/0fffu0yhygbkgk3",
      externalLabel: { ar: "الرابط المباشر (يُحدَّث باستمرار)", en: "Live Link (Continuously Updated)" },
      attachments: []
    },
    {
      id: "awareness-workshop",
      category: "awareness",
      year: { ar: "ديسمبر 2026", en: "Dec 2026" },
      icon: "users",
      accent: "#1d6f8a",
      coverImage: "",
      title: {
        ar: "ورشة توعية في الأمن السيبراني – مختبرات الهجوم والدفاع",
        en: "Cybersecurity Awareness Workshop – Attack & Defense Labs"
      },
      summary: {
        ar: "عروض حية لهجمات Wi-Fi والتصيد الاحتيالي، مع خطط دفاع متعددة الطبقات.",
        en: "Live Wi-Fi and phishing attack demos, paired with defense-in-depth playbooks."
      },
      details: {
        ar: "ورشة عملية تعرض كيف تحدث الهجمات الشائعة على الشبكات اللاسلكية والمستخدمين، وكيف نحمي أنفسنا منها.",
        en: "A practical workshop showing how common attacks on wireless networks and users happen, and how to defend against them."
      },
      impact: {
        ar: [
          "بناء عروض حية لاستطلاع Wi-Fi وهجوم Evil Twin وكسر كلمات المرور بـ Hashcat وWireGuard VPN والتصيد الاحتيالي.",
          "تقديم خطط دفاع متعددة الطبقات تشمل WPA3 وPasskeys وDoH وSHA-256."
        ],
        en: [
          "Built live Wi-Fi recon, Evil Twin, Hashcat cracking, WireGuard VPN, and phishing lab demos.",
          "Presented practical defense-in-depth playbooks covering WPA3, Passkeys, DoH, and SHA-256."
        ]
      },
      tags: ["Wireshark", "Hashcat", "Hostapd", "Bettercap", "WireGuard", "Python", "Kali Linux"],
      externalUrl: "https://canva.link/7b1g97zc4vo85zx",
      externalLabel: { ar: "الرابط المباشر (يُحدَّث باستمرار)", en: "Live Link (Continuously Updated)" },
      attachments: []
    },
    {
      id: "wazuh-sysmon",
      category: "siem",
      year: { ar: "أغسطس 2022", en: "Aug 2022" },
      icon: "shield",
      accent: "#17364a",
      coverImage: "",
      title: {
        ar: "نشر نظام Wazuh SIEM ودمجه مع Sysmon",
        en: "Wazuh SIEM Deployment & Sysmon Integration"
      },
      summary: {
        ar: "نشر Wazuh SIEM ودمجه مع Sysmon لتمرير السجلات المتقدمة، وربط التهديدات بإطار MITRE ATT&CK.",
        en: "Deployed Wazuh SIEM with Sysmon for advanced log forwarding, mapping threats to MITRE ATT&CK."
      },
      details: {
        ar: "مشروع منشور على GitHub يوثّق نشر Wazuh ودمج Sysmon (إعدادات SwiftOnSecurity) مع توثيق عربي.",
        en: "A GitHub project documenting the Wazuh deployment and Sysmon integration (SwiftOnSecurity config), with Arabic documentation."
      },
      impact: {
        ar: [
          "نشر Wazuh SIEM ودمج Sysmon (SwiftOnSecurity) لتمرير السجلات المتقدمة.",
          "تحليل الأنشطة غير الطبيعية وربط التهديدات بإطار MITRE ATT&CK، وكتابة توثيق عربي."
        ],
        en: [
          "Deployed Wazuh SIEM and integrated Sysmon (SwiftOnSecurity) for advanced log forwarding.",
          "Analyzed anomalies, mapped threats to MITRE ATT&CK, and authored Arabic documentation."
        ]
      },
      tags: ["Wazuh", "Sysmon", "VirtualBox", "Windows", "Linux", "SIEM", "MITRE ATT&CK", "Log Analysis"],
      externalUrl: "https://github.com/D1HM/Wazuh-Sysmon",
      externalLabel: { ar: "عرض المشروع على GitHub", en: "View on GitHub" },
      attachments: []
    }
  ],

  // Protected Vault Settings (real files & names are encrypted inside vault/manifest.enc)
  vault: {
    manifestUrl: "vault/manifest.enc",
    catalogUrl: "vault/catalog.json",
    basePath: "vault/",
    // Generic teaser cards shown while locked (no private data exposed)
    lockedPreviewCards: [
      {
        icon: "graduation",
        title: { ar: "الشهادات الأكاديمية", en: "Academic Degrees & Transcripts" },
        subtitle: { ar: "وثائق التخرج والسجلات الرسمية", en: "Degrees and official academic records" }
      },
      {
        icon: "badge",
        title: { ar: "الشهادات المهنية والتدريبية", en: "Professional Certifications" },
        subtitle: { ar: "الاعتمادات والدورات المتخصصة", en: "Accredited certificates and specialized courses" }
      },
      {
        icon: "file-check",
        title: { ar: "خطابات الخبرة والتوصية", en: "Experience & Recommendation Letters" },
        subtitle: { ar: "شهادات الخبرة والتزكيات الرسمية", en: "Employment verifications and endorsements" }
      },
      {
        icon: "shield-lock",
        title: { ar: "مرفقات ووثائق خاصة إضافية", en: "Additional Confidential Documents" },
        subtitle: { ar: "ملفات حساسة مخصصة لجهات التوظيف", en: "Sensitive files reserved for authorized reviewers" }
      }
    ],
    // Pre-filled request message used in LinkedIn (auto-copied), Email, and WhatsApp
    requestMessage: {
      subject: {
        ar: "طلب رمز الوصول إلى خزنة الشهادات - السيرة الذاتية",
        en: "Access Passcode Request – Protected Credentials Vault"
      },
      body: {
        ar: "السلام عليكم عبدالرحمن،\nاطّلعت على سيرتك الذاتية الرقمية وأرغب في الحصول على رمز الوصول (كلمة المرور) للاطلاع على الشهادات والوثائق الخاصة.\nشكراً لك.",
        en: "Hello Abdulrahman,\nI reviewed your digital CV and would like to request the access passcode to view your protected certificates and official documents.\nThank you."
      }
    }
  }
};

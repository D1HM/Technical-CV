import { SITE_CONFIG } from "./config.js";
import {
  base64ToBytes,
  createZipBlob,
  decryptJsonManifest,
  decryptWithRawKey
} from "./crypto.js";

/* ============================================================================
   SVG Icon Library (Zero external icon dependencies)
   ============================================================================ */
const ICONS = {
  home: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/></svg>`,
  fileText: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>`,
  layers: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  lock: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  unlock: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>`,
  shieldLock: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><rect x="9" y="11" width="6" height="5" rx="1"/><path d="M10 11V9a2 2 0 1 1 4 0v2"/></svg>`,
  shield: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  key: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg>`,
  moon: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  sun: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
  mapPin: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  linkedin: `<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
  mail: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  phone: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  message: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
  userPlus: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>`,
  github: `<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.73.5.75 5.65.75 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.71-3.87-1.57-3.87-1.57-.52-1.36-1.28-1.72-1.28-1.72-1.05-.73.08-.72.08-.72 1.16.08 1.77 1.22 1.77 1.22 1.03 1.8 2.7 1.28 3.36.98.1-.76.4-1.28.73-1.58-2.55-.3-5.24-1.31-5.24-5.82 0-1.29.45-2.34 1.2-3.16-.12-.3-.52-1.52.11-3.17 0 0 .98-.32 3.2 1.21a10.9 10.9 0 0 1 5.83 0c2.22-1.53 3.2-1.21 3.2-1.21.63 1.65.23 2.87.11 3.17.75.82 1.2 1.87 1.2 3.16 0 4.52-2.69 5.52-5.26 5.81.41.36.79 1.08.79 2.18v3.24c0 .31.21.68.8.56A11.52 11.52 0 0 0 23.25 12C23.25 5.65 18.27.5 12 .5z"/></svg>`,
  arrowRight: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  sparkles: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/></svg>`,
  userCheck: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/></svg>`,
  briefcase: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
  award: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>`,
  printer: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`,
  download: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  eye: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  eyeOff: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
  close: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  copy: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  paperclip: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>`,
  externalLink: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  archive: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>`,
  graduation: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  badge: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/></svg>`,
  "file-check": `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="m9 15 2 2 4-4"/></svg>`,
  "shield-lock": `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><rect x="9" y="11" width="6" height="5" rx="1"/><path d="M10 11V9a2 2 0 1 1 4 0v2"/></svg>`,
  network: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg>`,
  activity: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  users: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  image: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`
};

/* ============================================================================
   UI Translations (Arabic & English)
   ============================================================================ */
const UI_STRINGS = {
  ar: {
    pageTitle: (name) => `${name} | السيرة الذاتية والملف الرقمي`,
    nav: {
      overview: "الرئيسية",
      cv: "السيرة الذاتية",
      projects: "المشاريع والإنجازات",
      vault: "الشهادات والوثائق",
      overviewShort: "الرئيسية",
      cvShort: "السيرة",
      projectsShort: "المشاريع",
      vaultShort: "الشهادات"
    },
    hero: {
      linkedin: "حساب LinkedIn",
      email: "البريد الإلكتروني",
      whatsapp: "واتساب",
      github: "GitHub",
      saveContact: "حفظ جهة الاتصال",
      contactSaved: "تم تحميل بطاقة جهة الاتصال (.vcf)"
    },
    overview: {
      cvCardTitle: "السيرة الذاتية التفاعلية",
      cvCardDesc: "استعرض وحمّل السيرة الذاتية باللغتين العربية والإنجليزية بجودة عالية مع دعم الطباعة.",
      openCv: "عرض السيرة الذاتية",
      projectsCardTitle: "المشاريع والإنجازات",
      projectsCardDesc: "تصفح أبرز المشاريع والأعمال الموثقة مع إمكانية معاينة المرفقات والتقارير مباشرة.",
      exploreProjects: "تصفح المشاريع",
      vaultCardTitle: "الشهادات والوثائق الرسمية",
      vaultCardDesc: "شهاداتي الأكاديمية والمهنية وخطابات الخبرة محفوظة ومشفّرة حفاظاً على الخصوصية، وتُفتح برمز وصول خاص.",
      vaultCardUnlockedDesc: "الشهادات والوثائق مفتوحة في جلستك الحالية — يمكنك استعراضها وتحميلها الآن.",
      openVault: "استعراض الشهادات أو طلب رمز الوصول",
      enterUnlockedVault: "استعراض الشهادات المفتوحة"
    },
    cv: {
      heading: "السيرة الذاتية",
      subtitle: "اختر اللغة المناسبة للمعاينة أو التحميل المباشر بصيغة PDF.",
      print: "طباعة",
      download: "تحميل PDF",
      loading: "جاري تحميل السيرة الذاتية...",
      pages: (n) => (n === 1 ? "صفحة واحدة" : `${n} صفحات`),
      loadError: (file) => `<strong>تعذر عرض ملف السيرة الذاتية.</strong><br>تأكد من وجود الملف التالي في مجلد الموقع:<br><code>${file}</code>`
    },
    projects: {
      heading: "المشاريع والإنجازات",
      subtitle: "أعمال ومبادرات عامة متاحة للجميع مع إمكانية معاينة المرفقات والتقارير.",
      viewDetails: "التفاصيل والمرفقات",
      attachments: (n) => (n === 0 ? "بدون مرفقات" : n === 1 ? "مرفق واحد" : `${n} مرفقات`),
      impactTitle: "أبرز النتائج والأثر",
      attachmentsTitle: "الملفات والمرفقات العامة",
      visitExternal: "فتح الرابط الخارجي",
      empty: "لا توجد عناصر ضمن هذا التصنيف حالياً."
    },
    vault: {
      encryptedShort: "ملفات محمية",
      encryptionBadge: "وثائق مشفّرة ومحمية",
      restrictedBadge: "بإذن وصول خاص",
      lockedTitle: "الشهادات والوثائق الرسمية",
      lockedDesc: "تضم هذه المساحة شهاداتي الأكاديمية والمهنية وخطابات الخبرة الرسمية. وحرصاً على خصوصية البيانات الشخصية، جميع الملفات مشفّرة بالكامل — يسعدني مشاركة رمز الوصول معك عند التواصل.",
      enterPasswordBtn: "إدخال رمز الوصول لعرض الملفات",
      requestPasswordBtn: "تواصل معي لطلب رمز الوصول",
      lockedPreviewHint: "فئات الشهادات والوثائق المحفوظة (الملفات مشفّرة بالكامل ولا تُعرض إلا برمز الوصول)",
      lockedCatalogHint: "الشهادات والوثائق المتاحة — الملفات مشفّرة حفاظاً على الخصوصية، اختر أي وثيقة لإدخال رمز الوصول أو طلبه",
      lockedTag: "محمي 🔒",
      lockedCardCta: "معاينة / تحميل — يتطلب رمز وصول",
      lockedPreviewBtn: "معاينة",
      lockedDownloadBtn: "تحميل",
      unlockedTitle: "مرحباً بك — الشهادات والوثائق الرسمية",
      unlockedMeta: (count) => `أصبحت ${count} وثيقة جاهزة الآن للمعاينة والتحميل بأمان خلال جلستك الحالية.`,
      downloadAll: "تحميل الكل (ZIP)",
      downloadingAll: "جاري تجهيز الملف المضغوط...",
      lockNow: "إغلاق الملفات الآن",
      lockedToast: "تم إغلاق الملفات الخاصة وحماية الجلسة 🔒",
      unlockedToast: "أهلاً بك — تم فتح الشهادات والوثائق الرسمية بنجاح 🔓",
      allCategory: "الكل",
      categories: {
        academic: "الشهادات الأكاديمية",
        professional: "الشهادات المهنية",
        experience: "الخبرة والتوصيات",
        other: "وثائق أخرى"
      }
    },
    modal: {
      securityPill: "ملفات خاصة • مشفّرة ومحمية",
      title: "ملفات خاصة — حفاظاً على الخصوصية",
      desc: "تضم هذه المساحة شهاداتي الأكاديمية والمهنية ووثائقي الرسمية. وحرصاً على خصوصية البيانات الشخصية، أُتيح الاطلاع عليها وتحميلها عبر رمز وصول خاص — يسعدني جداً مشاركته معك عند التواصل.",
      reasonForCard: (cardTitle) => `للاطلاع على «${cardTitle}» أو تحميلها، يرجى إدخال رمز الوصول الخاص. حفاظاً على الخصوصية، الملفات مشفّرة ولا تُعرض للعامة — ويسعدني مشاركة الرمز معك مباشرة.`,
      passwordLabel: "لديك رمز الوصول؟ أدخله هنا لعرض الملفات",
      unlockBtn: "تأكيد الرمز وعرض الملفات",
      unlockingBtn: "جاري التحقق وتجهيز الملفات...",
      noPasswordDivider: "ليس لديك رمز الوصول؟ يسعدني مشاركته معك عند التواصل",
      readyMsgLabel: "رسالة طلب جاهزة للتواصل:",
      copyMsg: "نسخ",
      copiedToast: "تم نسخ رسالة الطلب بنجاح",
      linkedinCopyToast: "تم نسخ رسالة الطلب — الصقها الآن في محادثة LinkedIn",
      linkedinBtn: "LinkedIn",
      linkedinSub: "نسخ الرسالة وفتح الحساب",
      emailBtn: "البريد الإلكتروني",
      emailSub: "رسالة طلب جاهزة",
      whatsappBtn: "واتساب",
      whatsappSub: "محادثة برسالة جاهزة",
      errEmpty: "يرجى إدخال رمز الوصول أولاً.",
      errWrong: "رمز الوصول غير صحيح. تأكد من الأحرف الكبيرة والصغيرة أو اطلبه من الأسفل.",
      errNotFound: "لم يتم رفع ملفات الشهادات المشفّرة بعد.",
      errCrypto: "تعذر فتح الملفات في هذا المتصفح (يرجى فتح الموقع عبر HTTPS)."
    },
    common: {
      preview: "معاينة",
      download: "تحميل",
      decrypting: "جاري فك التشفير...",
      pdf: "PDF",
      image: "صورة",
      previewError: "تعذر عرض الملف للمعاينة، يمكنك تحميله مباشرة."
    },
    footer: {
      copy: (year, name) => `© ${year} ${name} — جميع الحقوق محفوظة.`,
      privacyNote: "الشهادات والوثائق الخاصة مشفّرة ومحمية بالكامل ولا تُعرض للعامة."
    }
  },
  en: {
    pageTitle: (name) => `${name} | Digital CV & Portfolio`,
    nav: {
      overview: "Overview",
      cv: "Technical CV",
      projects: "Projects",
      vault: "Credentials",
      overviewShort: "Home",
      cvShort: "CV",
      projectsShort: "Projects",
      vaultShort: "Credentials"
    },
    hero: {
      linkedin: "LinkedIn Profile",
      email: "Email Me",
      whatsapp: "WhatsApp",
      github: "GitHub",
      saveContact: "Save Contact",
      contactSaved: "Contact card (.vcf) downloaded"
    },
    overview: {
      cvCardTitle: "Interactive Technical CV",
      cvCardDesc: "View and download the bilingual Arabic & English CV in crisp high resolution with print support.",
      openCv: "Open CV Viewer",
      projectsCardTitle: "Projects & Achievements",
      projectsCardDesc: "Explore documented projects and accomplishments with inline PDF & image previews.",
      exploreProjects: "Browse Projects",
      vaultCardTitle: "Verified Credentials & Documents",
      vaultCardDesc: "My academic degrees, certifications, and official letters—kept private and encrypted, shared gladly via access passcode.",
      vaultCardUnlockedDesc: "Credentials are unlocked for your current session — view or download any document.",
      openVault: "View Credentials or Request Access",
      enterUnlockedVault: "View Unlocked Credentials"
    },
    cv: {
      heading: "Curriculum Vitae",
      subtitle: "Switch between Arabic and English editions, zoom in, print, or download PDF.",
      print: "Print",
      download: "Download PDF",
      loading: "Loading CV document...",
      pages: (n) => (n === 1 ? "1 page" : `${n} pages`),
      loadError: (file) => `<strong>Unable to display the CV PDF.</strong><br>Make sure this file exists in the repository root:<br><code>${file}</code>`
    },
    projects: {
      heading: "Projects & Achievements",
      subtitle: "Public work, milestones, and technical reports open for everyone to explore.",
      viewDetails: "Details & Files",
      attachments: (n) => (n === 0 ? "No files" : n === 1 ? "1 attachment" : `${n} attachments`),
      impactTitle: "Key Outcomes & Impact",
      attachmentsTitle: "Public Attachments",
      visitExternal: "Open External Link",
      empty: "No items in this category yet."
    },
    vault: {
      encryptedShort: "Private",
      encryptionBadge: "Encrypted & Protected",
      restrictedBadge: "Private Access",
      lockedTitle: "Verified Credentials & Official Documents",
      lockedDesc: "This space holds my academic degrees, professional certifications, and official letters. Out of respect for personal privacy, all files are encrypted — I would be glad to share the access passcode when you reach out.",
      enterPasswordBtn: "Enter Access Passcode",
      requestPasswordBtn: "Contact Me for Access",
      lockedPreviewHint: "Document categories available here (files stay encrypted until unlocked with a passcode)",
      lockedCatalogHint: "Certificates & official documents available — files are encrypted for privacy; select any item to enter or request the passcode",
      lockedTag: "Private 🔒",
      lockedCardCta: "Preview / Download — Passcode Required",
      lockedPreviewBtn: "Preview",
      lockedDownloadBtn: "Download",
      unlockedTitle: "Welcome — Verified Credentials & Documents",
      unlockedMeta: (count) => `${count} verified document(s) are now ready to preview or download during your session.`,
      downloadAll: "Download All (ZIP)",
      downloadingAll: "Preparing ZIP archive...",
      lockNow: "Lock Documents",
      lockedToast: "Private documents locked and session cleared 🔒",
      unlockedToast: "Welcome — official credentials unlocked successfully 🔓",
      allCategory: "All",
      categories: {
        academic: "Academic Degrees",
        professional: "Certifications",
        experience: "Experience & Letters",
        other: "Other Documents"
      }
    },
    modal: {
      securityPill: "Private Documents • Encrypted & Protected",
      title: "Private Documents — Protected for Privacy",
      desc: "This space holds my academic degrees, certifications, and official records. Out of respect for personal privacy, viewing and downloading require a private access passcode — I would be glad to share it with you directly.",
      reasonForCard: (cardTitle) => `To view or download “${cardTitle}”, please enter the access passcode. For privacy, files are encrypted and not publicly accessible — I'd be happy to share the passcode with you directly.`,
      passwordLabel: "Have the access passcode? Enter it below",
      unlockBtn: "Unlock & View Documents",
      unlockingBtn: "Verifying & preparing files...",
      noPasswordDivider: "Need the passcode? I'd be glad to share it with you",
      readyMsgLabel: "Ready-to-send request message:",
      copyMsg: "Copy",
      copiedToast: "Request message copied to clipboard",
      linkedinCopyToast: "Request message copied — paste it in your LinkedIn message!",
      linkedinBtn: "LinkedIn",
      linkedinSub: "Copy message & open profile",
      emailBtn: "Email",
      emailSub: "Pre-filled email request",
      whatsappBtn: "WhatsApp",
      whatsappSub: "Pre-filled chat message",
      errEmpty: "Please enter the access passcode.",
      errWrong: "Incorrect passcode. Please check your spelling or request access below.",
      errNotFound: "Encrypted credentials archive was not found.",
      errCrypto: "Unable to unlock files in this browser (please open over HTTPS)."
    },
    common: {
      preview: "Preview",
      download: "Download",
      decrypting: "Decrypting...",
      pdf: "PDF",
      image: "Image",
      previewError: "Could not render inline preview. You can still download the file."
    },
    footer: {
      copy: (year, name) => `© ${year} ${name} — All rights reserved.`,
      privacyNote: "Private certificates and documents are encrypted and restricted from public access."
    }
  }
};

/* ============================================================================
   Application State
   ============================================================================ */
const SESSION_VAULT_KEY = "cv_vault_session_v1";
const THEME_STORAGE_KEY = "cv_portfolio_theme";

const state = {
  lang: "ar",
  cvLang: "ar",
  cvZoom: 1,
  cvRenderToken: 0,
  cvLoadedOnce: false,
  lastViewportWidth: window.innerWidth,
  activeTab: "overview",
  projectFilter: "all",
  vaultFilter: "all",
  lockedVaultFilter: "all",
  vaultPublicCatalog: null, // Optional public-listed items from vault/catalog.json
  pendingVaultAction: null, // { itemId, action: "preview" | "download" }
  vaultUnlocked: false,
  vaultMasterKey: null,     // Uint8Array (32 bytes)
  vaultManifest: null,      // Decrypted manifest object
  decryptedCache: new Map(), // itemId -> { bytes: Uint8Array, mimeType: string }
  activeBlobUrls: new Set(),
  previewState: null        // { type, url, bytes, name, zoom, token }
};

let pdfjsLibPromise = null;
let toastTimer = null;

async function getPdfJs() {
  if (!pdfjsLibPromise) {
    pdfjsLibPromise = import("https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs").then((lib) => {
      lib.GlobalWorkerOptions.workerSrc =
        "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs";
      return lib;
    });
  }
  return pdfjsLibPromise;
}

/* ============================================================================
   Helpers
   ============================================================================ */
const $ = (id) => document.getElementById(id);

function icon(name) {
  return ICONS[name] || "";
}

function t(obj) {
  if (obj == null) return "";
  if (typeof obj === "string") return obj;
  return obj[state.lang] ?? obj.en ?? obj.ar ?? "";
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function showToast(message, duration = 3400) {
  const toastEl = $("toast");
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, duration);
}

async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    return true;
  } catch {
    return false;
  } finally {
    ta.remove();
  }
}

function createManagedBlobUrl(bytes, mimeType) {
  const blob = new Blob([bytes], { type: mimeType || "application/octet-stream" });
  const url = URL.createObjectURL(blob);
  state.activeBlobUrls.add(url);
  return url;
}

function revokeAllBlobUrls() {
  for (const url of state.activeBlobUrls) {
    URL.revokeObjectURL(url);
  }
  state.activeBlobUrls.clear();
}

function triggerDownloadFromBytes(bytes, filename, mimeType) {
  const url = createManagedBlobUrl(bytes, mimeType);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename || "document";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => {
    URL.revokeObjectURL(url);
    state.activeBlobUrls.delete(url);
  }, 5000);
}

function injectStaticIcons() {
  document.querySelectorAll("[data-icon]").forEach((el) => {
    const name = el.getAttribute("data-icon");
    el.innerHTML = icon(name);
  });
}

/* ============================================================================
   Theme Management
   ============================================================================ */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const iconEl = $("themeIcon");
  if (iconEl) iconEl.innerHTML = icon(theme === "dark" ? "sun" : "moon");
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.content = theme === "dark" ? "#08131c" : "#0f293a";
}

function initTheme() {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  const preferred = saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  applyTheme(preferred);

  $("themeToggleBtn").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_STORAGE_KEY, next);
    applyTheme(next);
  });
}

/* ============================================================================
   Language & RTL/LTR Rendering
   ============================================================================ */
function detectInitialLanguage() {
  const param = new URLSearchParams(window.location.search).get("lang");
  if (param === "ar" || param === "en") return param;
  return SITE_CONFIG.defaultLanguage === "en" ? "en" : "ar";
}

function setLanguage(lang, updateUrl = true) {
  state.lang = lang === "en" ? "en" : "ar";
  const strings = UI_STRINGS[state.lang];

  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  document.title = strings.pageTitle(t(SITE_CONFIG.profile.name));

  $("langArBtn").classList.toggle("active", state.lang === "ar");
  $("langEnBtn").classList.toggle("active", state.lang === "en");

  if (updateUrl) {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", state.lang);
    history.replaceState({}, "", url);
  }

  // Update static data-i18n labels
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const path = el.getAttribute("data-i18n").split(".");
    let val = strings;
    for (const part of path) val = val?.[part];
    if (typeof val === "string") el.textContent = val;
  });

  renderProfileAndOverview();
  renderProjectsSection();
  renderVaultSection();
  renderSecurityModalContacts();

  $("footerCopy").textContent = strings.footer.copy(new Date().getFullYear(), t(SITE_CONFIG.profile.name));
  $("footerMotto").textContent = SITE_CONFIG.profile.motto?.text || "";

  // Sync CV language when switching UI language
  state.cvLang = state.lang;
  updateCvControlsUi();
  if (state.activeTab === "cv") {
    renderCvDocument();
  }
}

/* ============================================================================
   Profile, Overview & vCard
   ============================================================================ */
function renderAvatar(containerEl) {
  const { avatarUrl, initials, name } = SITE_CONFIG.profile;
  if (avatarUrl) {
    containerEl.innerHTML = `<img src="${escapeHtml(avatarUrl)}" alt="${escapeHtml(t(name))}">`;
  } else {
    containerEl.textContent = t(initials);
  }
}

function downloadVCard() {
  const p = SITE_CONFIG.profile;
  const fullName = p.name.en || p.name.ar;
  const role = t(p.role);
  const siteUrl = p.contact.website || `${window.location.origin}${window.location.pathname}`;
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${fullName}`,
    `TITLE:${role}`
  ];
  if (p.contact.phoneDisplay) lines.push(`TEL;TYPE=CELL:${p.contact.phoneDisplay}`);
  if (p.contact.email) lines.push(`EMAIL;TYPE=INTERNET:${p.contact.email}`);
  if (siteUrl) lines.push(`URL:${siteUrl}`);
  if (p.contact.linkedin) lines.push(`X-SOCIALPROFILE;TYPE=linkedin:${p.contact.linkedin}`);
  lines.push(`NOTE:Digital CV & Portfolio (${siteUrl})`);
  lines.push("END:VCARD");

  const bytes = new TextEncoder().encode(lines.join("\r\n"));
  triggerDownloadFromBytes(bytes, `${fullName.replace(/\s+/g, "_")}.vcf`, "text/vcard;charset=utf-8");
  showToast(UI_STRINGS[state.lang].hero.contactSaved);
}

function renderProfileAndOverview() {
  const p = SITE_CONFIG.profile;
  const strings = UI_STRINGS[state.lang];

  renderAvatar($("headerAvatar"));
  renderAvatar($("heroAvatar"));

  $("headerName").textContent = t(p.name);
  $("headerRole").textContent = t(p.role);
  $("heroName").textContent = t(p.name);
  $("heroRole").textContent = t(p.role);
  $("heroTagline").textContent = t(p.tagline);

  const mottoEl = $("heroMotto");
  if (p.motto?.text) {
    mottoEl.hidden = false;
    $("mottoText").textContent = `“${p.motto.text}”`;
    const sub = t(p.motto.translation);
    $("mottoSub").textContent = sub;
    $("mottoSub").hidden = !sub;
  } else {
    mottoEl.hidden = true;
  }
  $("locationText").textContent = t(p.location);

  const availPill = $("availabilityPill");
  availPill.hidden = !p.availability?.show;
  $("availabilityText").textContent = t(p.availability);

  // Contact Buttons (LinkedIn, Email, WhatsApp, GitHub, vCard)
  const actionsEl = $("heroContactActions");
  const btns = [];
  if (p.contact.linkedin) {
    btns.push(
      `<a class="btn btn-linkedin" href="${escapeHtml(p.contact.linkedin)}" target="_blank" rel="noopener noreferrer">${icon("linkedin")}<span>${escapeHtml(strings.hero.linkedin)}</span></a>`
    );
  }
  if (p.contact.email) {
    btns.push(
      `<a class="btn btn-primary" href="mailto:${encodeURIComponent(p.contact.email)}">${icon("mail")}<span>${escapeHtml(strings.hero.email)}</span></a>`
    );
  }
  if (p.contact.whatsapp) {
    const cleanPhone = p.contact.whatsapp.replace(/[^\d]/g, "");
    btns.push(
      `<a class="btn btn-whatsapp" href="https://wa.me/${cleanPhone}" target="_blank" rel="noopener noreferrer">${icon("message")}<span>${escapeHtml(strings.hero.whatsapp)}</span></a>`
    );
  }
  if (p.contact.github) {
    btns.push(
      `<a class="btn btn-secondary" href="${escapeHtml(p.contact.github)}" target="_blank" rel="noopener noreferrer">${icon("github")}<span>${escapeHtml(strings.hero.github)}</span></a>`
    );
  }
  btns.push(
    `<button type="button" class="btn btn-secondary" id="saveVcardBtn">${icon("userPlus")}<span>${escapeHtml(strings.hero.saveContact)}</span></button>`
  );
  actionsEl.innerHTML = btns.join("");
  $("saveVcardBtn")?.addEventListener("click", downloadVCard);

  // Highlights
  $("heroHighlights").innerHTML = SITE_CONFIG.highlights
    .map(
      (h) => `
      <div class="highlight-item">
        <strong>${escapeHtml(t(h.value))}</strong>
        <span>${escapeHtml(t(h.label))}</span>
      </div>`
    )
    .join("");

  // Overview counts & Vault status text
  $("overviewProjectCount").textContent = String(SITE_CONFIG.projects.length);
  $("overviewVaultDesc").textContent = state.vaultUnlocked
    ? strings.overview.vaultCardUnlockedDesc
    : strings.overview.vaultCardDesc;
  $("overviewVaultCta").textContent = state.vaultUnlocked
    ? strings.overview.enterUnlockedVault
    : strings.overview.openVault;
  $("overviewVaultIcon").innerHTML = icon(state.vaultUnlocked ? "unlock" : "shieldLock");

  // Summary cards
  $("expertiseTitle").textContent = t(SITE_CONFIG.summaryCards.expertise.title);
  const expertise = SITE_CONFIG.summaryCards.expertise;
  const tagsFor = (tags) => (Array.isArray(tags) ? tags : (tags?.[state.lang] || []));
  const groups = expertise.groups || [{ title: null, tags: expertise.tags }];
  $("expertiseTags").innerHTML = groups
    .map((g) => `
      <div class="skill-group">
        ${g.title ? `<h4 class="skill-group-title">${escapeHtml(t(g.title))}</h4>` : ""}
        <div class="tag-cloud">
          ${tagsFor(g.tags).map((tag) => `<span class="skill-tag">${escapeHtml(tag)}</span>`).join("")}
        </div>
      </div>`)
    .join("");

  $("quickFactsTitle").textContent = t(SITE_CONFIG.summaryCards.quickFacts.title);
  $("quickFactsList").innerHTML = SITE_CONFIG.summaryCards.quickFacts.items
    .map(
      (item) => `
      <li>
        <span class="fact-icon">${icon(item.icon)}</span>
        <span>${escapeHtml(t(item))}</span>
      </li>`
    )
    .join("");

  // Career timeline
  $("timelineGrid").innerHTML = (SITE_CONFIG.timeline || [])
    .map((section) => `
      <div class="surface-card timeline-card">
        <div class="section-mini-head">
          <span class="mini-icon">${icon(section.icon || "briefcase")}</span>
          <h3>${escapeHtml(t(section.title))}</h3>
        </div>
        <ol class="timeline-list">
          ${(section.items || []).map((item) => `
            <li class="timeline-item">
              <strong>${escapeHtml(t(item.title))}</strong>
              ${item.org ? `<span class="timeline-org">${escapeHtml(t(item.org))}</span>` : ""}
              ${item.period ? `<span class="timeline-period">${escapeHtml(t(item.period))}</span>` : ""}
            </li>`).join("")}
        </ol>
      </div>`)
    .join("");
}

/* ============================================================================
   Tab Routing (Hash-aware: #overview, #cv, #projects, #vault)
   ============================================================================ */
const VALID_TABS = ["overview", "cv", "projects", "vault"];

function switchTab(tabName, updateHash = true) {
  if (!VALID_TABS.includes(tabName)) tabName = "overview";
  state.activeTab = tabName;

  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `panel-${tabName}`);
  });

  document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === tabName);
  });

  if (updateHash) {
    const url = new URL(window.location.href);
    url.hash = tabName === "overview" ? "" : `#${tabName}`;
    history.replaceState({}, "", url);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });

  if (tabName === "cv" && !state.cvLoadedOnce) {
    renderCvDocument();
  }
}

function updateVaultNavIndicators() {
  const iconName = state.vaultUnlocked ? "unlock" : "lock";
  $("desktopVaultIcon").innerHTML = icon(iconName);
  $("mobileVaultIcon").innerHTML = icon(iconName);
  $("desktopVaultTab").classList.toggle("unlocked", state.vaultUnlocked);
  $("mobileVaultTab").classList.toggle("unlocked", state.vaultUnlocked);
  renderProfileAndOverview();
}

/* ============================================================================
   CV PDF Viewer (Upgraded PDF.js with Zoom, HiDPI, Links & Mobile Scroll Fix)
   ============================================================================ */
function updateCvControlsUi() {
  const cvCfg = SITE_CONFIG.cvFiles[state.cvLang];
  $("cvLangArBtn").classList.toggle("active", state.cvLang === "ar");
  $("cvLangEnBtn").classList.toggle("active", state.cvLang === "en");
  $("cvZoomReset").textContent = `${Math.round(state.cvZoom * 100)}%`;

  const dl = $("cvDownloadBtn");
  dl.href = cvCfg.file;
  dl.setAttribute("download", cvCfg.downloadName || cvCfg.file);
}

async function renderPdfIntoContainer(source, containerEl, zoomFactor, tokenCheck, showLinks = true) {
  const pdfjsLib = await getPdfJs();
  const loadingTask = typeof source === "string"
    ? pdfjsLib.getDocument({ url: source })
    : pdfjsLib.getDocument({ data: source.slice() }); // slice prevents detached buffer reuse issues

  const pdf = await loadingTask.promise;
  if (!tokenCheck()) return 0;

  containerEl.innerHTML = "";
  const containerWidth = Math.max(280, Math.min(containerEl.clientWidth - 24, 960));
  const outputScale = Math.min(window.devicePixelRatio || 1, 2.5);

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    if (!tokenCheck()) return 0;

    const page = await pdf.getPage(pageNum);
    const baseViewport = page.getViewport({ scale: 1 });
    const cssScale = (containerWidth / baseViewport.width) * zoomFactor;
    const cssViewport = page.getViewport({ scale: cssScale });
    const renderViewport = page.getViewport({ scale: cssScale * outputScale });

    const pageBox = document.createElement("div");
    pageBox.className = "page-container";
    pageBox.dir = "ltr"; // Prevent RTL inheritance from breaking pdf.js glyph placement
    pageBox.style.width = `${Math.floor(cssViewport.width)}px`;
    pageBox.style.height = `${Math.floor(cssViewport.height)}px`;
    pageBox.setAttribute("aria-label", `Page ${pageNum} of ${pdf.numPages}`);

    const canvas = document.createElement("canvas");
    canvas.className = "pdf-page";
    canvas.dir = "ltr";
    canvas.width = Math.floor(renderViewport.width);
    canvas.height = Math.floor(renderViewport.height);
    const ctx = canvas.getContext("2d", { alpha: false });
    if ("direction" in ctx) ctx.direction = "ltr";
    pageBox.appendChild(canvas);
    containerEl.appendChild(pageBox);

    await page.render({ canvasContext: ctx, viewport: renderViewport }).promise;

    if (showLinks) {
      const annotations = await page.getAnnotations({ intent: "display" });
      const links = annotations.filter((a) => a.subtype === "Link" && (a.url || a.unsafeUrl));
      if (links.length > 0) {
        const annotLayer = document.createElement("div");
        annotLayer.className = "annotation-layer";
        for (const annot of links) {
          const href = annot.url || annot.unsafeUrl;
          if (!href) continue;
          const rect = pdfjsLib.Util.normalizeRect(
            cssViewport.convertToViewportRectangle(annot.rect)
          );
          const a = document.createElement("a");
          a.href = href;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.className = "pdf-link";
          a.title = href.replace(/^mailto:|^tel:/, "");
          a.style.left = `${rect[0]}px`;
          a.style.top = `${rect[1]}px`;
          a.style.width = `${rect[2] - rect[0]}px`;
          a.style.height = `${rect[3] - rect[1]}px`;
          annotLayer.appendChild(a);
        }
        pageBox.appendChild(annotLayer);
      }
    }
  }

  return pdf.numPages;
}

async function renderCvDocument() {
  const token = ++state.cvRenderToken;
  const cvCfg = SITE_CONFIG.cvFiles[state.cvLang];
  const strings = UI_STRINGS[state.lang].cv;
  const stage = $("cvViewer");
  const pageInd = $("cvPageIndicator");

  updateCvControlsUi();
  pageInd.hidden = true;
  stage.innerHTML = `<div class="viewer-status"><div class="spinner"></div><p>${escapeHtml(strings.loading)}</p></div>`;

  try {
    const numPages = await renderPdfIntoContainer(
      cvCfg.file,
      stage,
      state.cvZoom,
      () => token === state.cvRenderToken,
      true
    );
    if (token !== state.cvRenderToken) return;
    state.cvLoadedOnce = true;
    pageInd.textContent = strings.pages(numPages);
    pageInd.hidden = false;
  } catch (err) {
    console.error("CV PDF error:", err);
    if (token !== state.cvRenderToken) return;
    stage.innerHTML = `<div class="viewer-status error">${strings.loadError(escapeHtml(cvCfg.file))}</div>`;
  }
}

/* ============================================================================
   Projects & Achievements Section + Modal
   ============================================================================ */
function renderProjectsSection() {
  const strings = UI_STRINGS[state.lang].projects;
  const filtersEl = $("projectFilters");
  const gridEl = $("projectsGrid");

  filtersEl.innerHTML = SITE_CONFIG.projectCategories
    .map(
      (cat) => `
      <button type="button" class="filter-pill ${state.projectFilter === cat.id ? "active" : ""}" data-proj-filter="${escapeHtml(cat.id)}">
        ${escapeHtml(t(cat))}
      </button>`
    )
    .join("");

  filtersEl.querySelectorAll("[data-proj-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.projectFilter = btn.getAttribute("data-proj-filter");
      renderProjectsSection();
    });
  });

  const filtered = state.projectFilter === "all"
    ? SITE_CONFIG.projects
    : SITE_CONFIG.projects.filter((p) => p.category === state.projectFilter);

  if (filtered.length === 0) {
    gridEl.innerHTML = `<div class="viewer-status">${escapeHtml(strings.empty)}</div>`;
    return;
  }

  const catMap = Object.fromEntries(SITE_CONFIG.projectCategories.map((c) => [c.id, t(c)]));

  gridEl.innerHTML = filtered
    .map((proj) => {
      const attCount = (proj.attachments || []).length;
      const cover = proj.coverImage
        ? `<img src="${escapeHtml(proj.coverImage)}" alt="${escapeHtml(t(proj.title))}" loading="lazy">`
        : `<div class="project-cover-placeholder">${icon(proj.icon || "layers")}</div>`;
      return `
      <article class="project-card">
        <div class="project-cover" style="${proj.accent && !proj.coverImage ? `background: linear-gradient(135deg, #0f293a, ${escapeHtml(proj.accent)})` : ""}">
          ${cover}
          <div class="project-badges">
            <span class="cover-pill">${escapeHtml(catMap[proj.category] || proj.category)}</span>
            <span class="cover-pill">${escapeHtml(t(proj.year))}</span>
          </div>
        </div>
        <div class="project-content">
          <h3>${escapeHtml(t(proj.title))}</h3>
          <p>${escapeHtml(t(proj.summary))}</p>
          <div class="project-tags">
            ${(proj.tags || []).map((tag) => `<span class="mini-tag">${escapeHtml(tag)}</span>`).join("")}
          </div>
          <div class="project-footer">
            ${proj.externalUrl
              ? `<a class="attach-count project-link" href="${escapeHtml(proj.externalUrl)}" target="_blank" rel="noopener noreferrer">${icon(proj.externalUrl.includes("github.com") ? "github" : "externalLink")} ${escapeHtml(t(proj.externalLabel) || strings.visitExternal)}</a>`
              : `<span class="attach-count">${icon("paperclip")} ${escapeHtml(strings.attachments(attCount))}</span>`}
            <button type="button" class="btn btn-secondary btn-sm" data-open-project="${escapeHtml(proj.id)}">
              <span>${escapeHtml(strings.viewDetails)}</span>
              <span class="dir-arrow">${icon("arrowRight")}</span>
            </button>
          </div>
        </div>
      </article>`;
    })
    .join("");

  gridEl.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-open-project");
      const proj = SITE_CONFIG.projects.find((p) => p.id === id);
      if (proj) openProjectModal(proj);
    });
  });
}

function openProjectModal(proj) {
  const strings = UI_STRINGS[state.lang].projects;
  const common = UI_STRINGS[state.lang].common;
  const catObj = SITE_CONFIG.projectCategories.find((c) => c.id === proj.category);
  const impacts = proj.impact?.[state.lang] || [];
  const attachments = proj.attachments || [];

  const body = $("projectModalBody");
  body.innerHTML = `
    ${proj.coverImage ? `<img class="proj-modal-cover" src="${escapeHtml(proj.coverImage)}" alt="${escapeHtml(t(proj.title))}">` : ""}
    <div class="proj-modal-meta">
      <span class="mini-tag">${escapeHtml(catObj ? t(catObj) : proj.category)}</span>
      <span class="mini-tag">${escapeHtml(t(proj.year))}</span>
    </div>
    <h3 class="proj-modal-title" id="projectModalTitle">${escapeHtml(t(proj.title))}</h3>
    <p class="proj-modal-desc">${escapeHtml(t(proj.details) || t(proj.summary))}</p>
    ${impacts.length ? `
      <h4 style="margin:0 0 8px;font-size:15px;">${escapeHtml(strings.impactTitle)}</h4>
      <ul class="impact-list">
        ${impacts.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
      </ul>
    ` : ""}
    <div class="project-tags" style="margin-bottom:18px;">
      ${(proj.tags || []).map((tag) => `<span class="skill-tag">${escapeHtml(tag)}</span>`).join("")}
    </div>
    ${proj.externalUrl ? `
      <div style="margin-bottom:18px;">
        <a class="btn btn-primary btn-sm" href="${escapeHtml(proj.externalUrl)}" target="_blank" rel="noopener noreferrer">
          ${icon(proj.externalUrl.includes("github.com") ? "github" : "externalLink")}<span>${escapeHtml(t(proj.externalLabel) || strings.visitExternal)}</span>
        </a>
      </div>
    ` : ""}
    ${attachments.length ? `
      <h4 style="margin:0 0 8px;font-size:15px;">${escapeHtml(strings.attachmentsTitle)}</h4>
      <div class="attachments-list">
        ${attachments.map((att, idx) => `
          <div class="attachment-row">
            <div class="attachment-info">
              <span class="file-type-badge ${att.type === "pdf" ? "file-type-pdf" : "file-type-img"}">${escapeHtml(att.type === "pdf" ? common.pdf : common.image)}</span>
              <span>${escapeHtml(t(att.name))}</span>
            </div>
            <div class="attachment-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-preview-proj-att="${idx}">
                ${icon("eye")}<span>${escapeHtml(common.preview)}</span>
              </button>
              <a class="btn btn-primary btn-sm" href="${escapeHtml(att.url)}" download>
                ${icon("download")}<span>${escapeHtml(common.download)}</span>
              </a>
            </div>
          </div>
        `).join("")}
      </div>
    ` : ""}
  `;

  body.querySelectorAll("[data-preview-proj-att]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const att = attachments[Number(btn.getAttribute("data-preview-proj-att"))];
      if (!att) return;
      openPreviewModal({
        title: t(att.name),
        type: att.type,
        url: att.url,
        downloadName: att.url.split("/").pop() || "attachment"
      });
    });
  });

  openModal("projectModal");
}

/* ============================================================================
   Protected Vault (Encrypted Files + Public Preview Catalog + Security Modal)
   ============================================================================ */
async function loadPublicVaultCatalog() {
  const url = SITE_CONFIG.vault.catalogUrl;
  if (!url) return;
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    if (Array.isArray(data?.items) && data.items.length > 0) {
      state.vaultPublicCatalog = data.items;
      if (!state.vaultUnlocked) {
        renderLockedPreviewCards();
      }
    }
  } catch {
    // Optional file — silently fall back to generic locked category cards
  }
}

function renderVaultSection() {
  $("vaultLockedView").hidden = state.vaultUnlocked;
  $("vaultUnlockedView").hidden = !state.vaultUnlocked;

  if (!state.vaultUnlocked) {
    renderLockedPreviewCards();
  } else {
    renderUnlockedVaultItems();
  }
}

function renderLockedPreviewCards() {
  const strings = UI_STRINGS[state.lang].vault;
  const common = UI_STRINGS[state.lang].common;
  const grid = $("lockedPreviewGrid");
  const filtersEl = $("lockedVaultFilters");
  const hintEl = $("lockedSectionHint");

  const publicItems = state.vaultPublicCatalog;

  // Mode 1: Public catalog available — show real document titles/descriptions (still locked & encrypted!)
  if (Array.isArray(publicItems) && publicItems.length > 0) {
    if (hintEl) hintEl.textContent = strings.lockedCatalogHint;

    const uniqueCats = ["all", ...new Set(publicItems.map((i) => i.category || "other"))];
    if (uniqueCats.length > 2) {
      filtersEl.hidden = false;
      filtersEl.innerHTML = uniqueCats
        .map((cat) => {
          const label = cat === "all" ? strings.allCategory : (strings.categories[cat] || cat);
          return `<button type="button" class="filter-pill ${state.lockedVaultFilter === cat ? "active" : ""}" data-locked-filter="${escapeHtml(cat)}">${escapeHtml(label)}</button>`;
        })
        .join("");

      filtersEl.querySelectorAll("[data-locked-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.lockedVaultFilter = btn.getAttribute("data-locked-filter");
          renderLockedPreviewCards();
        });
      });
    } else {
      filtersEl.hidden = true;
    }

    const visible = state.lockedVaultFilter === "all"
      ? publicItems
      : publicItems.filter((i) => (i.category || "other") === state.lockedVaultFilter);

    grid.innerHTML = visible
      .map((item) => {
        const isPdf = item.fileType === "pdf";
        const catLabel = strings.categories[item.category] || item.category || "";
        return `
        <article class="locked-doc-card locked-catalog-card" data-locked-item="${escapeHtml(item.id)}">
          <div class="locked-card-head">
            <span class="file-type-badge ${isPdf ? "file-type-pdf" : "file-type-img"}">
              ${icon(isPdf ? "fileText" : "image")}
              <span>${escapeHtml(isPdf ? common.pdf : common.image)}</span>
            </span>
            <span class="locked-pill">${icon("lock")}<span>${escapeHtml(strings.lockedTag)}</span></span>
          </div>
          <div>
            <h3>${escapeHtml(t(item.title))}</h3>
            ${item.issuer ? `<p class="vault-doc-issuer">${escapeHtml(t(item.issuer))}</p>` : ""}
          </div>
          ${item.description ? `<p class="vault-doc-desc">${escapeHtml(t(item.description))}</p>` : ""}
          <div class="vault-doc-meta">
            ${escapeHtml(catLabel)}${item.date ? ` • ${escapeHtml(item.date)}` : ""}
          </div>
          <div class="vault-doc-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-locked-action="preview" data-locked-id="${escapeHtml(item.id)}">
              ${icon("lock")}<span>${escapeHtml(strings.lockedPreviewBtn)}</span>
            </button>
            <button type="button" class="btn btn-amber btn-sm" data-locked-action="download" data-locked-id="${escapeHtml(item.id)}">
              ${icon("lock")}<span>${escapeHtml(strings.lockedDownloadBtn)}</span>
            </button>
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-locked-action]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const itemId = btn.getAttribute("data-locked-id");
        const action = btn.getAttribute("data-locked-action");
        const item = publicItems.find((i) => i.id === itemId);
        openSecurityModal({
          cardTitle: item ? t(item.title) : null,
          focusPassword: true,
          pendingItemId: itemId,
          pendingAction: action
        });
      });
    });

    grid.querySelectorAll("[data-locked-item]").forEach((cardEl) => {
      cardEl.addEventListener("click", () => {
        const itemId = cardEl.getAttribute("data-locked-item");
        const item = publicItems.find((i) => i.id === itemId);
        openSecurityModal({
          cardTitle: item ? t(item.title) : null,
          focusPassword: true,
          pendingItemId: itemId,
          pendingAction: "preview"
        });
      });
    });
    return;
  }

  // Mode 2: Fallback when no public items are exposed — generic locked category cards
  if (filtersEl) filtersEl.hidden = true;
  if (hintEl) hintEl.textContent = strings.lockedPreviewHint;

  grid.innerHTML = SITE_CONFIG.vault.lockedPreviewCards
    .map((card, idx) => `
      <article class="locked-doc-card" data-locked-card="${idx}" tabindex="0" role="button">
        <div class="locked-card-head">
          <div class="locked-cat-icon">${icon(card.icon || "shield-lock")}</div>
          <span class="locked-pill">${icon("lock")}<span>${escapeHtml(strings.lockedTag)}</span></span>
        </div>
        <div>
          <h3>${escapeHtml(t(card.title))}</h3>
          <p>${escapeHtml(t(card.subtitle))}</p>
        </div>
        <div class="redacted-lines" aria-hidden="true">
          <div class="redacted-bar w-80"></div>
          <div class="redacted-bar w-55"></div>
        </div>
        <div class="locked-card-cta">
          <span>${escapeHtml(strings.lockedCardCta)}</span>
          <span class="dir-arrow">${icon("arrowRight")}</span>
        </div>
      </article>
    `)
    .join("");

  grid.querySelectorAll("[data-locked-card]").forEach((el) => {
    const open = () => {
      const card = SITE_CONFIG.vault.lockedPreviewCards[Number(el.getAttribute("data-locked-card"))];
      openSecurityModal({ cardTitle: card ? t(card.title) : null, focusPassword: true });
    };
    el.addEventListener("click", open);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

function renderSecurityModalContacts() {
  const strings = UI_STRINGS[state.lang].modal;
  const contact = SITE_CONFIG.profile.contact;
  const reqBody = t(SITE_CONFIG.vault.requestMessage.body);
  const reqSubject = t(SITE_CONFIG.vault.requestMessage.subject);

  $("requestMsgText").textContent = reqBody;

  const buttons = [];

  if (contact.linkedin) {
    buttons.push(`
      <button type="button" class="contact-req-btn contact-req-linkedin" id="reqLinkedinBtn">
        ${icon("linkedin")}
        <span>${escapeHtml(strings.linkedinBtn)}</span>
        <small>${escapeHtml(strings.linkedinSub)}</small>
      </button>
    `);
  }

  if (contact.email) {
    const mailHref = `mailto:${encodeURIComponent(contact.email)}?subject=${encodeURIComponent(reqSubject)}&body=${encodeURIComponent(reqBody)}`;
    buttons.push(`
      <a class="contact-req-btn contact-req-email" href="${mailHref}">
        ${icon("mail")}
        <span>${escapeHtml(strings.emailBtn)}</span>
        <small>${escapeHtml(strings.emailSub)}</small>
      </a>
    `);
  }

  if (contact.whatsapp) {
    const cleanPhone = contact.whatsapp.replace(/[^\d]/g, "");
    const waHref = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(reqBody)}`;
    buttons.push(`
      <a class="contact-req-btn contact-req-whatsapp" href="${waHref}" target="_blank" rel="noopener noreferrer">
        ${icon("message")}
        <span>${escapeHtml(strings.whatsappBtn)}</span>
        <small>${escapeHtml(strings.whatsappSub)}</small>
      </a>
    `);
  }

  $("modalContactButtons").innerHTML = buttons.join("");

  $("reqLinkedinBtn")?.addEventListener("click", async () => {
    await copyToClipboard(reqBody);
    showToast(strings.linkedinCopyToast, 4500);
    window.open(contact.linkedin, "_blank", "noopener,noreferrer");
  });
}

function openSecurityModal({ cardTitle = null, focusPassword = true, scrollToRequest = false, pendingItemId = null, pendingAction = null } = {}) {
  const strings = UI_STRINGS[state.lang].modal;
  state.pendingVaultAction = pendingItemId ? { itemId: pendingItemId, action: pendingAction || "preview" } : null;
  $("vaultModalReason").textContent = cardTitle
    ? strings.reasonForCard(cardTitle)
    : strings.desc;
  $("vaultErrorBox").hidden = true;
  $("vaultPasswordInput").value = "";
  $("vaultPasswordInput").type = "password";
  $("togglePasswordVis").innerHTML = icon("eye");

  renderSecurityModalContacts();
  openModal("vaultModal");

  setTimeout(() => {
    if (scrollToRequest) {
      $("requestAccessSection")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else if (focusPassword) {
      $("vaultPasswordInput")?.focus();
    }
  }, 120);
}

async function handleVaultUnlockSubmit(event) {
  event.preventDefault();
  const strings = UI_STRINGS[state.lang].modal;
  const password = $("vaultPasswordInput").value;
  const errBox = $("vaultErrorBox");
  const wrap = $("passwordInputWrap");

  errBox.hidden = true;

  if (!password.trim()) {
    showVaultError(strings.errEmpty);
    return;
  }

  setUnlockLoading(true);
  try {
    const res = await fetch(SITE_CONFIG.vault.manifestUrl, { cache: "no-store" });
    if (!res.ok) {
      throw new Error("MANIFEST_NOT_FOUND");
    }
    const encBytes = new Uint8Array(await res.arrayBuffer());
    const manifest = await decryptJsonManifest(encBytes, password);

    if (!manifest || !manifest.masterKey || !Array.isArray(manifest.items)) {
      throw new Error("INVALID_FORMAT");
    }

    state.vaultMasterKey = base64ToBytes(manifest.masterKey);
    state.vaultManifest = manifest;
    state.vaultUnlocked = true;
    state.vaultFilter = "all";
    state.decryptedCache.clear();

    // Persist ONLY for this browser tab session (cleared automatically on tab close or Lock button)
    try {
      sessionStorage.setItem(
        SESSION_VAULT_KEY,
        JSON.stringify({ masterKey: manifest.masterKey, manifest })
      );
    } catch {
      // sessionStorage quota or private mode - fine, stays in memory
    }

    const pending = state.pendingVaultAction;
    state.pendingVaultAction = null;

    closeModal("vaultModal");
    updateVaultNavIndicators();
    renderVaultSection();
    showToast(UI_STRINGS[state.lang].vault.unlockedToast);

    // If user clicked Preview/Download on a specific locked document, fulfill it right away!
    if (pending?.itemId) {
      const targetItem = manifest.items.find((i) => i.id === pending.itemId);
      if (targetItem) {
        if (pending.action === "download") {
          fetchAndDecryptVaultItem(targetItem)
            .then((dec) => triggerDownloadFromBytes(dec.bytes, targetItem.originalName || targetItem.file, dec.mimeType))
            .catch((e) => console.error(e));
        } else {
          fetchAndDecryptVaultItem(targetItem)
            .then((dec) => {
              const isPdf = dec.mimeType.includes("pdf");
              openPreviewModal({
                title: t(targetItem.title) || targetItem.originalName,
                type: isPdf ? "pdf" : "image",
                bytes: dec.bytes,
                mimeType: dec.mimeType,
                downloadName: targetItem.originalName || `${targetItem.id}.${isPdf ? "pdf" : "png"}`
              });
            })
            .catch((e) => console.error(e));
        }
      }
    }
  } catch (err) {
    console.warn("Vault unlock failed:", err.message);
    wrap.classList.remove("shake");
    void wrap.offsetWidth;
    wrap.classList.add("shake");

    if (err.message === "MANIFEST_NOT_FOUND") {
      showVaultError(strings.errNotFound);
    } else if (err.message.includes("Web Crypto")) {
      showVaultError(strings.errCrypto);
    } else {
      showVaultError(strings.errWrong);
    }
  } finally {
    setUnlockLoading(false);
  }
}

function showVaultError(message) {
  const errBox = $("vaultErrorBox");
  errBox.textContent = message;
  errBox.hidden = false;
}

function setUnlockLoading(isLoading) {
  const strings = UI_STRINGS[state.lang].modal;
  $("vaultSubmitBtn").disabled = isLoading;
  $("vaultSubmitSpinner").hidden = !isLoading;
  $("vaultSubmitIcon").hidden = isLoading;
  $("vaultSubmitText").textContent = isLoading ? strings.unlockingBtn : strings.unlockBtn;
}

function restoreVaultSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_VAULT_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed?.masterKey && parsed?.manifest?.items) {
      state.vaultMasterKey = base64ToBytes(parsed.masterKey);
      state.vaultManifest = parsed.manifest;
      state.vaultUnlocked = true;
    }
  } catch {
    sessionStorage.removeItem(SESSION_VAULT_KEY);
  }
}

function lockVaultNow() {
  if (state.vaultMasterKey) {
    state.vaultMasterKey.fill(0);
  }
  state.vaultMasterKey = null;
  state.vaultManifest = null;
  state.vaultUnlocked = false;
  state.decryptedCache.clear();
  revokeAllBlobUrls();
  sessionStorage.removeItem(SESSION_VAULT_KEY);

  updateVaultNavIndicators();
  renderVaultSection();
  showToast(UI_STRINGS[state.lang].vault.lockedToast);
}

async function fetchAndDecryptVaultItem(item) {
  if (state.decryptedCache.has(item.id)) {
    return state.decryptedCache.get(item.id);
  }
  const url = `${SITE_CONFIG.vault.basePath}${item.file}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`Failed to fetch ${item.file}`);
  const encBytes = new Uint8Array(await res.arrayBuffer());
  const plainBytes = await decryptWithRawKey(encBytes, state.vaultMasterKey);
  const result = {
    bytes: plainBytes,
    mimeType: item.mimeType || (item.originalName?.toLowerCase().endsWith(".pdf") ? "application/pdf" : "image/png")
  };
  state.decryptedCache.set(item.id, result);
  return result;
}

function renderUnlockedVaultItems() {
  const strings = UI_STRINGS[state.lang].vault;
  const common = UI_STRINGS[state.lang].common;
  const items = state.vaultManifest?.items || [];

  $("vaultUnlockedMeta").textContent = strings.unlockedMeta(items.length);

  // Build dynamic category filters from actual decrypted items
  const uniqueCats = ["all", ...new Set(items.map((i) => i.category || "other"))];
  const filtersEl = $("vaultFilters");
  filtersEl.innerHTML = uniqueCats
    .map((cat) => {
      const label = cat === "all" ? strings.allCategory : (strings.categories[cat] || cat);
      return `<button type="button" class="filter-pill ${state.vaultFilter === cat ? "active" : ""}" data-vault-filter="${escapeHtml(cat)}">${escapeHtml(label)}</button>`;
    })
    .join("");

  filtersEl.querySelectorAll("[data-vault-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.vaultFilter = btn.getAttribute("data-vault-filter");
      renderUnlockedVaultItems();
    });
  });

  const visible = state.vaultFilter === "all"
    ? items
    : items.filter((i) => (i.category || "other") === state.vaultFilter);

  const grid = $("vaultItemsGrid");
  grid.innerHTML = visible
    .map((item) => {
      const isPdf = (item.mimeType || "").includes("pdf") || (item.originalName || "").toLowerCase().endsWith(".pdf");
      const catLabel = strings.categories[item.category] || item.category || "";
      return `
      <article class="vault-doc-card">
        <div class="vault-doc-top">
          <span class="file-type-badge ${isPdf ? "file-type-pdf" : "file-type-img"}">
            ${icon(isPdf ? "fileText" : "image")}
            <span>${escapeHtml(isPdf ? common.pdf : common.image)}</span>
          </span>
          <span class="doc-date">${escapeHtml(item.date || "")}</span>
        </div>
        <div>
          <h3>${escapeHtml(t(item.title) || item.originalName)}</h3>
          ${item.issuer ? `<p class="vault-doc-issuer">${escapeHtml(t(item.issuer))}</p>` : ""}
        </div>
        ${item.description ? `<p class="vault-doc-desc">${escapeHtml(t(item.description))}</p>` : ""}
        <div class="vault-doc-meta">
          ${escapeHtml(catLabel)}${item.size ? ` • ${formatBytes(item.size)}` : ""}
        </div>
        <div class="vault-doc-actions">
          <button type="button" class="btn btn-secondary btn-sm" data-vault-preview="${escapeHtml(item.id)}">
            ${icon("eye")}<span>${escapeHtml(common.preview)}</span>
          </button>
          <button type="button" class="btn btn-primary btn-sm" data-vault-download="${escapeHtml(item.id)}">
            ${icon("download")}<span>${escapeHtml(common.download)}</span>
          </button>
        </div>
      </article>`;
    })
    .join("");

  grid.querySelectorAll("[data-vault-preview]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const item = items.find((i) => i.id === btn.getAttribute("data-vault-preview"));
      if (!item) return;
      const origHtml = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = `<span>${escapeHtml(common.decrypting)}</span>`;
      try {
        const decrypted = await fetchAndDecryptVaultItem(item);
        const isPdf = decrypted.mimeType.includes("pdf");
        openPreviewModal({
          title: t(item.title) || item.originalName,
          type: isPdf ? "pdf" : "image",
          bytes: decrypted.bytes,
          mimeType: decrypted.mimeType,
          downloadName: item.originalName || `${item.id}.${isPdf ? "pdf" : "png"}`
        });
      } catch (err) {
        console.error(err);
        showToast(common.previewError);
      } finally {
        btn.disabled = false;
        btn.innerHTML = origHtml;
      }
    });
  });

  grid.querySelectorAll("[data-vault-download]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const item = items.find((i) => i.id === btn.getAttribute("data-vault-download"));
      if (!item) return;
      const origHtml = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = `<span>${escapeHtml(common.decrypting)}</span>`;
      try {
        const decrypted = await fetchAndDecryptVaultItem(item);
        triggerDownloadFromBytes(decrypted.bytes, item.originalName || item.file, decrypted.mimeType);
      } catch (err) {
        console.error(err);
        showToast(common.previewError);
      } finally {
        btn.disabled = false;
        btn.innerHTML = origHtml;
      }
    });
  });
}

async function handleDownloadAllVaultZip() {
  const items = state.vaultManifest?.items || [];
  if (!items.length) return;
  const strings = UI_STRINGS[state.lang].vault;
  const btn = $("vaultDownloadAllBtn");
  const origHtml = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = `<span>${escapeHtml(strings.downloadingAll)}</span>`;

  try {
    const entries = [];
    const usedNames = new Set();
    for (const item of items) {
      const decrypted = await fetchAndDecryptVaultItem(item);
      let name = (item.originalName || `${item.id}.bin`).replace(/[\\/]/g, "_");
      let counter = 2;
      while (usedNames.has(name)) {
        const dot = name.lastIndexOf(".");
        name = dot > 0 ? `${name.slice(0, dot)}_${counter}${name.slice(dot)}` : `${name}_${counter}`;
        counter++;
      }
      usedNames.add(name);
      entries.push({ name, data: decrypted.bytes });
    }
    const zipBlob = createZipBlob(entries);
    const url = URL.createObjectURL(zipBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Credentials_Vault.zip";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  } catch (err) {
    console.error(err);
    showToast(UI_STRINGS[state.lang].common.previewError);
  } finally {
    btn.disabled = false;
    btn.innerHTML = origHtml;
  }
}

/* ============================================================================
   Document / Image Lightbox Preview Modal
   ============================================================================ */
async function openPreviewModal({ title, type, url = null, bytes = null, mimeType = "", downloadName = "file" }) {
  const common = UI_STRINGS[state.lang].common;
  $("previewModalTitle").textContent = title;
  $("previewTypePill").textContent = type === "pdf" ? common.pdf : common.image;
  $("previewZoomControls").hidden = type !== "pdf";

  const token = Date.now();
  state.previewState = { title, type, url, bytes, mimeType, downloadName, zoom: 1, token };
  $("previewZoomReset").textContent = "100%";

  openModal("previewModal");
  await renderPreviewBody();
}

async function renderPreviewBody() {
  const ps = state.previewState;
  if (!ps) return;
  const body = $("previewBody");
  const common = UI_STRINGS[state.lang].common;
  const currentToken = ps.token;

  body.innerHTML = `<div class="viewer-status"><div class="spinner"></div></div>`;

  try {
    if (ps.type === "pdf") {
      const source = ps.bytes ? ps.bytes : ps.url;
      await renderPdfIntoContainer(
        source,
        body,
        ps.zoom,
        () => state.previewState && state.previewState.token === currentToken,
        true
      );
    } else {
      const imgSrc = ps.bytes ? createManagedBlobUrl(ps.bytes, ps.mimeType || "image/png") : ps.url;
      body.innerHTML = `<img class="preview-img" src="${escapeHtml(imgSrc)}" alt="${escapeHtml(ps.title)}">`;
    }
  } catch (err) {
    console.error("Preview error:", err);
    body.innerHTML = `<div class="viewer-status error">${escapeHtml(common.previewError)}</div>`;
  }
}

/* ============================================================================
   Generic Modal Controls
   ============================================================================ */
function openModal(id) {
  const modal = $(id);
  if (!modal) return;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  const modal = $(id);
  if (!modal) return;
  modal.hidden = true;
  const anyOpen = Array.from(document.querySelectorAll(".modal-backdrop")).some((m) => !m.hidden);
  if (!anyOpen) document.body.style.overflow = "";
}

/* ============================================================================
   Event Listeners & Bootstrap
   ============================================================================ */
function bindEvents() {
  // Language switch
  $("langArBtn").addEventListener("click", () => setLanguage("ar"));
  $("langEnBtn").addEventListener("click", () => setLanguage("en"));

  // Tab navigation (Desktop + Mobile Bottom Nav + Brand + Bento Cards)
  document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
  });

  document.querySelectorAll("[data-tab-link]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      switchTab(link.getAttribute("data-tab-link"));
    });
  });

  document.querySelectorAll("[data-tab-jump]").forEach((card) => {
    const go = () => switchTab(card.getAttribute("data-tab-jump"));
    card.addEventListener("click", go);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        go();
      }
    });
  });

  // CV controls
  $("cvLangArBtn").addEventListener("click", () => {
    state.cvLang = "ar";
    renderCvDocument();
  });
  $("cvLangEnBtn").addEventListener("click", () => {
    state.cvLang = "en";
    renderCvDocument();
  });
  $("cvZoomIn").addEventListener("click", () => {
    state.cvZoom = Math.min(2, Number((state.cvZoom + 0.2).toFixed(2)));
    renderCvDocument();
  });
  $("cvZoomOut").addEventListener("click", () => {
    state.cvZoom = Math.max(0.6, Number((state.cvZoom - 0.2).toFixed(2)));
    renderCvDocument();
  });
  $("cvZoomReset").addEventListener("click", () => {
    state.cvZoom = 1;
    renderCvDocument();
  });
  $("cvPrintBtn").addEventListener("click", () => window.print());

  // Re-render CV ONLY when viewport WIDTH changes meaningfully (prevents mobile scroll bar re-renders!)
  let resizeTimer;
  window.addEventListener("resize", () => {
    if (Math.abs(window.innerWidth - state.lastViewportWidth) < 12) return;
    state.lastViewportWidth = window.innerWidth;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (state.activeTab === "cv" && state.cvLoadedOnce) {
        renderCvDocument();
      }
    }, 260);
  });

  // Vault buttons & unlock form
  $("openUnlockModalBtn").addEventListener("click", () =>
    openSecurityModal({ focusPassword: true })
  );
  $("openRequestModalBtn").addEventListener("click", () =>
    openSecurityModal({ focusPassword: false, scrollToRequest: true })
  );
  $("vaultUnlockForm").addEventListener("submit", handleVaultUnlockSubmit);
  $("vaultLockNowBtn").addEventListener("click", lockVaultNow);
  $("vaultDownloadAllBtn").addEventListener("click", handleDownloadAllVaultZip);

  $("togglePasswordVis").addEventListener("click", () => {
    const inp = $("vaultPasswordInput");
    const show = inp.type === "password";
    inp.type = show ? "text" : "password";
    $("togglePasswordVis").innerHTML = icon(show ? "eyeOff" : "eye");
  });

  $("copyRequestMsgBtn").addEventListener("click", async () => {
    await copyToClipboard(t(SITE_CONFIG.vault.requestMessage.body));
    showToast(UI_STRINGS[state.lang].modal.copiedToast);
  });

  // Preview lightbox controls
  $("previewZoomIn").addEventListener("click", () => {
    if (!state.previewState) return;
    state.previewState.zoom = Math.min(2.2, Number((state.previewState.zoom + 0.2).toFixed(2)));
    $("previewZoomReset").textContent = `${Math.round(state.previewState.zoom * 100)}%`;
    renderPreviewBody();
  });
  $("previewZoomOut").addEventListener("click", () => {
    if (!state.previewState) return;
    state.previewState.zoom = Math.max(0.6, Number((state.previewState.zoom - 0.2).toFixed(2)));
    $("previewZoomReset").textContent = `${Math.round(state.previewState.zoom * 100)}%`;
    renderPreviewBody();
  });
  $("previewZoomReset").addEventListener("click", () => {
    if (!state.previewState) return;
    state.previewState.zoom = 1;
    $("previewZoomReset").textContent = "100%";
    renderPreviewBody();
  });
  $("previewDownloadBtn").addEventListener("click", () => {
    const ps = state.previewState;
    if (!ps) return;
    if (ps.bytes) {
      triggerDownloadFromBytes(ps.bytes, ps.downloadName, ps.mimeType);
    } else if (ps.url) {
      const a = document.createElement("a");
      a.href = ps.url;
      a.download = ps.downloadName;
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  });

  // Modal closing (close buttons, backdrop click, Escape key)
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close-modal")));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      ["previewModal", "projectModal", "vaultModal"].forEach((id) => {
        if (!$(id).hidden) closeModal(id);
      });
    }
  });

  window.addEventListener("hashchange", () => {
    const hashTab = window.location.hash.replace("#", "");
    if (VALID_TABS.includes(hashTab) && hashTab !== state.activeTab) {
      switchTab(hashTab, false);
    }
  });
}

function init() {
  injectStaticIcons();
  initTheme();
  restoreVaultSession();
  bindEvents();

  const initialLang = detectInitialLanguage();
  setLanguage(initialLang, false);
  updateVaultNavIndicators();

  const hashTab = window.location.hash.replace("#", "");
  switchTab(VALID_TABS.includes(hashTab) ? hashTab : "overview", false);
  loadPublicVaultCatalog();
}

init();

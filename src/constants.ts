import { SiteConfig } from "./types";

export const SITE_CONFIG_INITIAL: SiteConfig = {
  phone: "01000187892",
  whatsapp: "201000187892",
  email: "info@capitalcharcoal.com",
  facebook: "https://facebook.com/CapitalCharcoalFactory",
  instagram: "https://instagram.com/capital_charcoal",
  logo: "https://images.unsplash.com/photo-1599619351208-3e6c839d6828?q=80&w=100&auto=format&fit=crop",
  address: {
    ar: "دمياط الجديدة، المنطقة الصناعية - مصنع فحم العاصمة",
    en: "New Damietta, Industrial Area - Capital Charcoal Factory",
  },
  heroTitle: {
    ar: "فحم العاصمة - التميز في كل شروة",
    en: "Capital Charcoal - Excellence in Every Batch",
  },
  heroSub: {
    ar: "المصدر الأول في مصر لأجود أنواع الفحم النباتي والمضغوط. نضمن لك حرارة تدوم طويلاً ونقاءً لا يضاهى.",
    en: "The primary source in Egypt for the finest natural and compressed charcoal. We guarantee long-lasting heat and unmatched purity.",
  },
  heroImage: "https://images.unsplash.com/photo-1541810270-3601557ba8d6?q=80&w=2070&auto=format&fit=crop",
};

export const TRANSLATIONS: any = {
  ar: {
    home: "الرئيسية",
    products: "المنتجات",
    gallery: "المعرض",
    articles: "المدونة",
    contactUs: "اتصل بنا",
    about: "من نحن",
    privacy: "الخصوصية",
    whatsapp: "واتساب",
    call: "اتصال",
    price: "طلب سعر",
    address: "الموقع",
    heroTitle: "فحم العاصمة",
    heroSub: "الجودة والتميز",
    viewDetails: "التفاصيل",
    adminLogin: "الإدارة",
    logout: "خروج",
    save: "حفظ",
    delete: "حذف",
    addNew: "إضافة جديد",
    edit: "تعديل",
    cancel: "إلغاء",
    siteSettings: "الإعدادات",
    whyUs: "لماذا نحن؟",
    all: "الكل",
    searchPlaceholder: "ابحث عن نوع فحم...",
    noResults: "عذراً، لم نجد نتائج تطابق بحثك.",
    readMore: "اقرأ المزيد",
    otherArticles: "مقالات أخرى",
    backToCatalog: "العودة للكتالوج",
    productNotFound: "المنتج غير موجود",
    send: "إرسال الرسالة",
    name: "الاسم الكامل",
    email: "البريد الإلكتروني",
    message: "الرسالة",
    footerText: "فحم العاصمة - جودة عالمية للتصدير لكافة أنحاء العالم. متخصصون في فحم الحمضيات والجزورين والقرض.",
    rights: "جميع الحقوق محفوظة © 2026 فحم العاصمة",
    qualityJourney: "رحلة الجودة",
    qualitySub: "من الغابة إلى منزلك، نتبع أدق المعايير العالمية لضمان تفوقنا.",
    steps: [
      { t: "اختيار الأخشاب", d: "ننتقي أجود أنواع أخشاب الحمضيات والطلح لضمان النقاء.", i: "🌲" },
      { t: "التفحيم الاحترافي", d: "استخدام أفران حديثة صديقة للبيئة لضمان أعلى نسبة كربون.", i: "🔥" },
      { t: "الغربلة والتنقية", d: "تنظيف الفحم من الأتربة والشوائب تماماً يدوياً وآلياً.", i: "✨" },
      { t: "التعبئة والتصدير", d: "تغليف احترافي يحمي المنتج حتى وصوله للعميل دولياً.", i: "🚢" }
    ],
    blogTitle: "المدونة والتقارير",
    reviewsTitle: "قصص النجاح",
    catalogLink: "عرض الكتالوج بالكامل",
    admin: {
      dashboard: "لوحة القيادة",
      productsMan: "إدارة المنتجات",
      articlesMan: "إدارة المدونة",
      reviewsMan: "إدارة التقييمات",
      settings: "إعدادات النظام",
      stats: "إحصائيات عامة",
      addProd: "إضافة منتج",
      addArt: "إضافة مقال",
      addRev: "إضافة تقييم",
    },
    categories: {
      Premium: "ممتاز",
      Citrus: "حمضيات",
      Industrial: "صناعي",
    },
  },
  en: {
    home: "Home",
    products: "Products",
    gallery: "Gallery",
    articles: "Blog",
    contactUs: "Contact",
    about: "About",
    privacy: "Privacy",
    whatsapp: "WhatsApp",
    call: "Call",
    price: "Quote",
    address: "Location",
    heroTitle: "Capital Charcoal",
    heroSub: "Quality & Excellence",
    viewDetails: "Details",
    adminLogin: "Admin Login",
    logout: "Logout",
    save: "Save",
    delete: "Delete",
    addNew: "Add New",
    edit: "Edit",
    cancel: "Cancel",
    siteSettings: "Settings",
    whyUs: "Why Us?",
    all: "All",
    searchPlaceholder: "Search charcoal types...",
    noResults: "No results matched your search.",
    readMore: "Read More",
    otherArticles: "Other Articles",
    backToCatalog: "Back to Catalog",
    productNotFound: "Product Not Found",
    send: "Send Message",
    name: "Full Name",
    email: "Email Address",
    message: "Message",
    footerText: "Capital Charcoal - Global quality for export worldwide. We specialize in Citrus, Casuarina, and Acacia charcoal.",
    rights: "All Rights Reserved © 2026 Capital Charcoal",
    qualityJourney: "Quality Journey",
    qualitySub: "From the forest to your home, we follow the most precise global standards.",
    steps: [
      { t: "Wood Selection", d: "We pick the finest citrus and acacia woods to ensure purity.", i: "🌲" },
      { t: "Expert Carbonization", d: "Modern eco-friendly kilns ensure the highest carbon ratio.", i: "🔥" },
      { t: "Sieving & Cleaning", d: "Removing dust and impurities manually and mechanically.", i: "✨" },
      { t: "Packing & Export", d: "Professional packing that protects the product worldwide.", i: "🚢" }
    ],
    blogTitle: "Expert Blog",
    reviewsTitle: "Success Stories",
    catalogLink: "Explore Full Catalog",
    admin: {
      dashboard: "Dashboard",
      productsMan: "Products",
      articlesMan: "Articles",
      reviewsMan: "Reviews",
      settings: "Settings",
      stats: "Statistics",
      addProd: "Add Product",
      addArt: "Add Article",
      addRev: "Add Review",
    },
    categories: {
      Premium: "Premium",
      Citrus: "Citrus",
      Industrial: "Industrial",
    },
  },
};

export const INITIAL_PRODUCTS: any[] = [
  {
    id: "1",
    name: { ar: "فحم حمضيات فاخر", en: "Premium Citrus Charcoal" },
    description: { 
      ar: "فحم طبيعي مستخرج من أشجار البرتقال والليمون، يتميز بحرارة عالية ورماد قليل جداً. مثالي للمشاوي والاستخدامات الراقية.",
      en: "Natural charcoal extracted from orange and lemon trees, characterized by high heat and very low ash. Ideal for grilling and high-end uses."
    },
    images: ["https://images.unsplash.com/photo-1541810270-3601557ba8d6?q=80&w=1200&auto=format&fit=crop"],
    category: "Citrus",
    price: 1500
  },
  {
    id: "2",
    name: { ar: "فحم الجزوارين المعد للتصدير", en: "Export Grade Casuarina Charcoal" },
    description: { 
      ar: "فحم جزوارين طبيعي 100%، خالي من الشوائب والأتربة، يتم إنتاجه في أفران حديثة لضمان الجودة العالية والاستدامة.",
      en: "100% natural Casuarina charcoal, free from impurities and dust, produced in modern kilns to ensure high quality and sustainability."
    },
    images: ["https://images.unsplash.com/photo-1599619351208-3e6c839d6828?q=80&w=1200&auto=format&fit=crop"],
    category: "Premium",
    price: 1200
  }
];

export const INITIAL_ARTICLES: any[] = [
  {
    id: "1",
    title: { ar: "كيف تختار أفضل نوع فحم لمطعمك؟", en: "How to choose the best charcoal for your restaurant?" },
    content: { 
      ar: `<p>اختيار الفحم المناسب يؤثر بشكل كبير على جودة الطعام وتكلفة التشغيل. في هذا المقال نناقش الفرق بين الفحم النباتي والفحم المضغوط وأيهما أفضل لكل استخدام.</p>
           <h3 class="font-black mt-8 mb-4">أولاً: الفحم النباتي الطبيعي</h3>
           <p>يتميز برائحة نفاذة وطبيعية تضفي نكهة مميزة للمشاوي، كما أنه يشتعل بسرعة.</p>
           <h3 class="font-black mt-8 mb-4">ثانياً: الفحم المضغوط</h3>
           <p>يستمر لفترات أطول ويوفر حرارة منتظمة، وهو مثالي للمطاعم التي تحتاج لتشغيل مستمر لساعات طويلة.</p>`,
      en: `<p>Choosing the right charcoal significantly impacts food quality and operating costs. In this article, we discuss the difference between natural and compressed charcoal and which is better for each use.</p>
           <h3 class="font-black mt-8 mb-4">First: Natural Charcoal</h3>
           <p>Characterized by a pungent and natural scent that adds a distinct flavor to grills, and it ignites quickly.</p>
           <h3 class="font-black mt-8 mb-4">Second: Compressed Charcoal</h3>
           <p>Lasts longer and provides consistent heat, ideal for restaurants that need continuous operation for long hours.</p>`
    },
    image: "https://images.unsplash.com/photo-1533604195573-a3a3bd3f5b4a?q=80&w=1200&auto=format&fit=crop",
    date: "2024-05-15"
  }
];

export const INITIAL_GALLERY: any[] = [
  { id: "g1", url: "https://images.unsplash.com/photo-1541810270-3601557ba8d6?q=80&w=800", title: { ar: "شحنة فحم حمضيات", en: "Citrus Charcoal Shipment" }, category: "products" },
  { id: "g2", url: "https://images.unsplash.com/photo-1599619351208-3e6c839d6828?q=80&w=800", title: { ar: "خط الإنتاج", en: "Production Line" }, category: "process" },
];

export const INITIAL_REVIEWS: any[] = [
  { id: "r1", author: "مطعم ريحانة", rating: 5, comment: { ar: "نتعامل مع فحم العاصمة منذ سنتين، جودة ثابتة وتوريد منتظم.", en: "We have been dealing with Capital Charcoal for two years, consistent quality and regular supply." }, avatar: "https://i.pravatar.cc/150?u=r1" },
  { id: "r2", author: "شركة الرافدين للتجارة", rating: 5, comment: { ar: "أفضل نوعية فحم حمضيات للتصدير وجدناها في مصر.", en: "Best quality citrus charcoal for export we found in Egypt." }, avatar: "https://i.pravatar.cc/150?u=r2" },
];

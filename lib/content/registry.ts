export type ContentType = "text" | "textarea" | "longtext";

export interface ContentRegistryItem {
  key: string;
  page: string;
  section: string;
  label: string;
  type: ContentType;
  defaultBn: string;
  defaultEn?: string;
  allowedPlaceholders?: string[];
  maxLength?: number;
}

export const CONTENT_REGISTRY: Record<string, ContentRegistryItem> = {
  // ==========================================
  // SITE METADATA & IDENTITY
  // ==========================================
  site_name: {
    key: "site_name",
    page: "site",
    section: "identity",
    label: "সাইটের মূল নাম (Site Name)",
    type: "text",
    defaultBn: "PropertyDesk | প্রপার্টিডেস্ক",
    defaultEn: "PropertyDesk",
    maxLength: 100,
  },
  site_tagline: {
    key: "site_tagline",
    page: "site",
    section: "identity",
    label: "সাইটের ট্যাগলাইন (Tagline)",
    type: "text",
    defaultBn: "প্রপার্টি ক্রয়-বিক্রয় ও হস্তান্তরের সমন্বিত প্ল্যাটফর্ম।",
    defaultEn: "An integrated platform for property buying, selling, and handover.",
    maxLength: 255,
  },
  site_meta_description: {
    key: "site_meta_description",
    page: "site",
    section: "identity",
    label: "মেটা বিবরণী (SEO Description)",
    type: "textarea",
    defaultBn: "চট্টগ্রামের সরাসরি জমি, বাণিজ্যিক প্লট ও আবাসন বিনিময় ব্যবস্থা।",
    defaultEn: "Verified institutional real estate exchange in Chattogram for direct transactions.",
    maxLength: 500,
  },

  // ==========================================
  // HEADER & NAVIGATION
  // ==========================================
  header_topbar_badge: {
    key: "header_topbar_badge",
    page: "header",
    section: "topbar",
    label: "টপবার ব্যাজ (Top Bar Badge)",
    type: "text",
    defaultBn: "চট্টগ্রামের ভেরিফাইড প্রপার্টি এক্সচেঞ্জ",
    defaultEn: "Verified Chattogram Exchange",
    maxLength: 100,
  },
  header_topbar_notice: {
    key: "header_topbar_notice",
    page: "header",
    section: "topbar",
    label: "টপবার নোটিশ (Top Bar Notice)",
    type: "text",
    defaultBn: "অফিসিয়াল হটলাইন ও লিগ্যাল সাপোর্ট ডেস্ক সক্রিয়",
    defaultEn: "Official legal support & hotline active",
    maxLength: 150,
  },
  header_nav_properties: {
    key: "header_nav_properties",
    page: "header",
    section: "navigation",
    label: "মেন্যু: প্রপার্টি সমূহ (Properties)",
    type: "text",
    defaultBn: "প্রপার্টি সমূহ",
    defaultEn: "Properties",
    maxLength: 50,
  },
  header_nav_post: {
    key: "header_nav_post",
    page: "header",
    section: "navigation",
    label: "মেন্যু: প্রপার্টি পোস্ট (Post Property)",
    type: "text",
    defaultBn: "প্রপার্টি পোস্ট",
    defaultEn: "Post Property",
    maxLength: 50,
  },
  header_nav_requirements: {
    key: "header_nav_requirements",
    page: "header",
    section: "navigation",
    label: "মেন্যু: চাহিদা জমা (Post Demand)",
    type: "text",
    defaultBn: "চাহিদা জমা",
    defaultEn: "Post Demand",
    maxLength: 50,
  },
  header_nav_developers: {
    key: "header_nav_developers",
    page: "header",
    section: "navigation",
    label: "মেন্যু: ডেভেলপার নেটওয়ার্ক (Developers)",
    type: "text",
    defaultBn: "ডেভেলপার নেটওয়ার্ক",
    defaultEn: "Developer Network",
    maxLength: 50,
  },
  header_nav_about: {
    key: "header_nav_about",
    page: "header",
    section: "navigation",
    label: "মেন্যু: আমাদের সম্পর্কে (About Us)",
    type: "text",
    defaultBn: "আমাদের সম্পর্কে",
    defaultEn: "About Us",
    maxLength: 50,
  },
  header_nav_contact: {
    key: "header_nav_contact",
    page: "header",
    section: "navigation",
    label: "মেন্যু: যোগাযোগ (Contact)",
    type: "text",
    defaultBn: "যোগাযোগ",
    defaultEn: "Contact",
    maxLength: 50,
  },
  header_login_btn: {
    key: "header_login_btn",
    page: "header",
    section: "navigation",
    label: "বাটন: লগইন (Login Button)",
    type: "text",
    defaultBn: "লগইন",
    defaultEn: "Login",
    maxLength: 50,
  },
  header_register_btn: {
    key: "header_register_btn",
    page: "header",
    section: "navigation",
    label: "বাটন: রেজিস্ট্রেশন (Register Button)",
    type: "text",
    defaultBn: "রেজিস্ট্রেশন",
    defaultEn: "Register",
    maxLength: 50,
  },

  // ==========================================
  // FOOTER
  // ==========================================
  footer_tagline: {
    key: "footer_tagline",
    page: "footer",
    section: "branding",
    label: "ফুটার ব্র্যান্ড ট্যাগলাইন (Footer Tagline)",
    type: "text",
    defaultBn: "চট্টগ্রামের বিশ্বস্ত প্রাতিষ্ঠানিক প্রপার্টি ও জমি বিনিময় প্ল্যাটফর্ম।",
    defaultEn: "Chattogram's institutional property and land exchange platform.",
    maxLength: 200,
  },
  footer_about_text: {
    key: "footer_about_text",
    page: "footer",
    section: "branding",
    label: "ফুটার পরিচিতি টেক্সট (Footer About Paragraph)",
    type: "textarea",
    defaultBn: "বিশ্বস্ত ও যাচাইকৃত, শতভাগ সত্য রেকর্ডে যাচাইকৃত ও নিরাপদ প্রপার্টি লেনদেনে আমরা চট্টগ্রামের শীর্ষ ডেভেলপার ও ভূমি মালিকদের সরাসরি সংযুক্ত করি।",
    defaultEn: "Facilitating direct, verified, and secure property transactions across premier Chattogram developers and landowners.",
    maxLength: 400,
  },
  footer_col_properties_title: {
    key: "footer_col_properties_title",
    page: "footer",
    section: "columns",
    label: "ফুটার কলাম ১ শিরোনাম (Categories Column)",
    type: "text",
    defaultBn: "প্রপার্টি ক্যাটাগরি",
    defaultEn: "Property Categories",
    maxLength: 50,
  },
  footer_col_links_title: {
    key: "footer_col_links_title",
    page: "footer",
    section: "columns",
    label: "ফুটার কলাম ২ শিরোনাম (Useful Links)",
    type: "text",
    defaultBn: "প্রয়োজনীয় লিংক",
    defaultEn: "Useful Links",
    maxLength: 50,
  },
  footer_col_contact_title: {
    key: "footer_col_contact_title",
    page: "footer",
    section: "columns",
    label: "ফুটার কলাম ৩ শিরোনাম (Office & Contact)",
    type: "text",
    defaultBn: "যোগাযোগ ও ঠিকানা",
    defaultEn: "Chattogram Office & Desk",
    maxLength: 50,
  },
  footer_copyright: {
    key: "footer_copyright",
    page: "footer",
    section: "legal",
    label: "ফুটার কপিরাইট নোটিশ (Copyright Notice)",
    type: "text",
    defaultBn: "© ২০২৬ PropertyDesk. সর্বস্বত্ব সংরক্ষিত।",
    defaultEn: "© 2026 PropertyDesk. All rights reserved.",
    maxLength: 100,
  },
  footer_disclaimer: {
    key: "footer_disclaimer",
    page: "footer",
    section: "legal",
    label: "ফুটার ডিসক্লেইমার (Transparency Notice)",
    type: "textarea",
    defaultBn: "প্রপার্টিডেস্ক একটি রেগুলেটেড ডিরেক্ট এক্সচেঞ্জ পোর্টাল। কোনো অননুমোদিত ছবি বা বিভ্রান্তিকর তথ্য প্রদর্শিত হয় না।",
    defaultEn: "PropertyDesk operates as an admin-regulated exchange. All listings utilize strictly verified metadata.",
    maxLength: 300,
  },

  // ==========================================
  // HOME PAGE
  // ==========================================
  home_hero_badge: {
    key: "home_hero_badge",
    page: "home",
    section: "hero",
    label: "হিরো ব্যাজ (Hero Badge)",
    type: "text",
    defaultBn: "জমি, ফ্ল্যাট ও বিল্ডিং ক্রয়-বিক্রয়ের বিশ্বস্ত প্রতিষ্ঠান",
    defaultEn: "Trusted Institution for Land, Flat & Building Buy-Sell",
    maxLength: 100,
  },
  home_hero_title: {
    key: "home_hero_title",
    page: "home",
    section: "hero",
    label: "হিরো মূল শিরোনাম (Hero Title)",
    type: "text",
    defaultBn: "প্রপার্টি ক্রয়-বিক্রয় ও হস্তান্তরের সমন্বিত প্ল্যাটফর্ম।",
    defaultEn: "An integrated platform for property buying, selling, and handover.",
    maxLength: 200,
  },
  home_hero_subtitle: {
    key: "home_hero_subtitle",
    page: "home",
    section: "hero",
    label: "হিরো সাব-টাইটেল (Hero Subtitle)",
    type: "textarea",
    defaultBn: "সম্পত্তি সংক্রান্ত প্রতিটি পদক্ষেপে সর্বোচ্চ গোপনীয়তা, পূর্ণ স্বচ্ছতা এবং নিরাপদ লেনদেনের নিশ্চয়তা দিতে আমরা অঙ্গীকারবদ্ধ।",
    defaultEn: "We are committed to ensuring maximum privacy, complete transparency, and secure transactions at every step of your property journey.",
    maxLength: 500,
  },
  home_hero_btn_properties: {
    key: "home_hero_btn_properties",
    page: "home",
    section: "hero",
    label: "হিরো বাটন ১ (Browse Button)",
    type: "text",
    defaultBn: "প্রপার্টি ব্রাউজ করুন",
    defaultEn: "Browse Properties",
    maxLength: 50,
  },
  home_hero_btn_post: {
    key: "home_hero_btn_post",
    page: "home",
    section: "hero",
    label: "হিরো বাটন ২ (Post Button)",
    type: "text",
    defaultBn: "প্রপার্টি পোস্ট করুন",
    defaultEn: "Post Property",
    maxLength: 50,
  },
  home_ticker_title: {
    key: "home_ticker_title",
    page: "home",
    section: "ticker",
    label: "টিকার শিরোনাম (Ticker Title)",
    type: "text",
    defaultBn: "লাইভ এক্সচেঞ্জ ইনডেক্স",
    defaultEn: "Live Exchange Index",
    maxLength: 100,
  },
  home_ticker_notice: {
    key: "home_ticker_notice",
    page: "home",
    section: "ticker",
    label: "টিকার নোটিশ (Ticker Notice)",
    type: "text",
    defaultBn: "চট্টগ্রাম রেগুলেটেড ডেস্ক: এগ্রাবাদ, জিইসি ও নাসিরাবাদ",
    defaultEn: "Chattogram Regulated Desk: Agrabad, GEC & Nasirabad",
    maxLength: 150,
  },
  home_ticker_tag: {
    key: "home_ticker_tag",
    page: "home",
    section: "ticker",
    label: "টিকার ট্যাগ (Ticker Tag)",
    type: "text",
    defaultBn: "Title & Deed অডিট সক্রিয়",
    defaultEn: "Title & Deed Audit Active",
    maxLength: 100,
  },
  home_seller_title: {
    key: "home_seller_title",
    page: "home",
    section: "cards",
    label: "সেলার কার্ড শিরোনাম (Seller Card Title)",
    type: "text",
    defaultBn: "আপনার প্রপার্টি পোস্ট করুন",
    defaultEn: "Post Your Property",
    maxLength: 100,
  },
  home_seller_desc: {
    key: "home_seller_desc",
    page: "home",
    section: "cards",
    label: "সেলার কার্ড বিবরণী (Seller Card Description)",
    type: "textarea",
    defaultBn: "মালিকের নাম, ফোন ও মূল দলিল জনসাধারণের সামনে প্রকাশ করা হয় না। কেবল অ্যাডমিন ভেরিফিকেশন ও অনুমোদিত আগ্রহী ক্রেতাদের কাছে ডেটা উপস্থাপন করা হয়।",
    defaultEn: "Owner identity and documents remain strictly confidential, disclosed only through admin review.",
    maxLength: 300,
  },
  home_buyer_title: {
    key: "home_buyer_title",
    page: "home",
    section: "cards",
    label: "বায়ার কার্ড শিরোনাম (Buyer Card Title)",
    type: "text",
    defaultBn: "আপনার প্রপার্টি রিকোয়ারমেন্ট জানান",
    defaultEn: "Submit Property Requirement",
    maxLength: 100,
  },
  home_buyer_desc: {
    key: "home_buyer_desc",
    page: "home",
    section: "cards",
    label: "বায়ার কার্ড বিবরণী (Buyer Card Description)",
    type: "textarea",
    defaultBn: "আপনার বাজেট, কাঙ্ক্ষিত এলাকা ও পরিমাপ নির্ধারণ করুন। ম্যাচিং অ্যালগরিদম ও ব্যাকঅফিস দল সরাসরি উপযুক্ত যাচাইকৃত লিস্টিং খুঁজে বের করবে।",
    defaultEn: "Specify budget, area, and preferences. Our matching engine will connect you with verified listings.",
    maxLength: 300,
  },
  home_jv_badge: {
    key: "home_jv_badge",
    page: "home",
    section: "jv",
    label: "জেভি ব্যানার ব্যাজ (JV Badge)",
    type: "text",
    defaultBn: "চট্টগ্রাম জয়েন্ট ভেঞ্চার (JV 50:50) মডেল",
    defaultEn: "Chattogram Joint Venture (JV) Framework",
    maxLength: 100,
  },
  home_jv_title: {
    key: "home_jv_title",
    page: "home",
    section: "jv",
    label: "জেভি ব্যানার শিরোনাম (JV Title)",
    type: "text",
    defaultBn: "জমি মালিক ও শীর্ষ ডেভেলপারদের সরাসরি অংশীদারিত্ব",
    defaultEn: "Direct Partnership Between Landowners & Premier Developers",
    maxLength: 200,
  },
  home_jv_desc: {
    key: "home_jv_desc",
    page: "home",
    section: "jv",
    label: "জেভি ব্যানার বিবরণী (JV Description)",
    type: "textarea",
    defaultBn: "আপনার যদি চট্টগ্রামে ৫ কাঠা বা ততোধিক জমি থাকে, তবে একক ব্রোকারের উপর নির্ভর না করে সরাসরি ইনস্টিটিউশনাল ডেভেলপারদের সাথে যুক্ত হন। আমরা EPIC Properties, BTI, CPDL এবং অনুমোদিত রিয়েল এস্টেট প্রতিষ্ঠানের সিনিয়র কনসালট্যান্টদের মাধ্যমে আইনি নিরাপত্তা ও সর্বোত্তম অনুপাত নিশ্চিত করি।",
    defaultEn: "Partner directly with leading developers for joint ventures with institutional legal safeguards.",
    maxLength: 500,
  },
  home_workflow_title: {
    key: "home_workflow_title",
    page: "home",
    section: "workflow",
    label: "ওয়ার্কফ্লো সেকশন শিরোনাম (Workflow Title)",
    type: "text",
    defaultBn: "কীভাবে কাজ করে প্রপার্টিডেস্ক",
    defaultEn: "How PropertyDesk Works",
    maxLength: 150,
  },
  home_workflow_desc: {
    key: "home_workflow_desc",
    page: "home",
    section: "workflow",
    label: "ওয়ার্কফ্লো সেকশন বিবরণী (Workflow Subtitle)",
    type: "textarea",
    defaultBn: "অযৌক্তিক ব্রোকারেজ কল নয়; একটি সুশৃঙ্খল, পাঁচ ধাপের নিয়ন্ত্রিত প্রক্রিয়ায় জমির রেকর্ড যাচাই ও লেনদেন সম্পন্ন হয়।",
    defaultEn: "A disciplined five-step verification workflow replacing haphazard brokerage.",
    maxLength: 300,
  },
  home_trust_privacy_title: {
    key: "home_trust_privacy_title",
    page: "home",
    section: "trust",
    label: "ট্রাস্ট পিলার ১: গোপনীয়তা (Privacy Title)",
    type: "text",
    defaultBn: "কঠোর গোপনীয়তা নীতি",
    defaultEn: "Strict Privacy Policy",
    maxLength: 100,
  },
  home_trust_privacy_desc: {
    key: "home_trust_privacy_desc",
    page: "home",
    section: "trust",
    label: "ট্রাস্ট পিলার ১: বিবরণী (Privacy Description)",
    type: "textarea",
    defaultBn: "কোনো জমির মূল দলিল, ঠিকানা বা মালিকের ফোন নম্বর ইন্টারনেটে উন্মুক্ত করা হয় না। কেবল উভয় পক্ষের প্রাথমিক সমঝোতা ও অ্যাডমিন স্ক্রিনিংয়ের পর পরিচয় বিনিময় হয়।",
    defaultEn: "No private documents or owner details are exposed publicly on the internet.",
    maxLength: 300,
  },
  home_trust_audit_title: {
    key: "home_trust_audit_title",
    page: "home",
    section: "trust",
    label: "ট্রাস্ট পিলার ২: অডিট (Audit Title)",
    type: "text",
    defaultBn: "সিএস, আরএস ও বিএস যাচাই",
    defaultEn: "CS, RS & BS Record Audit",
    maxLength: 100,
  },
  home_trust_audit_desc: {
    key: "home_trust_audit_desc",
    page: "home",
    section: "trust",
    label: "ট্রাস্ট পিলার ২: বিবরণী (Audit Description)",
    type: "textarea",
    defaultBn: "চট্টগ্রামের জমি জটিলতা নিরসনে আমাদের বিশেষ টিম রেকর্ড রুম ও এসি ল্যান্ড অফিসের সহায়তায় ভলিউম রেকর্ড, নামজারি ও ডিসিআর যাচাই করে নিশ্চিত করে।",
    defaultEn: "In-depth record scrutiny covering volume records, mutation, and DCR.",
    maxLength: 300,
  },
  home_trust_support_title: {
    key: "home_trust_support_title",
    page: "home",
    section: "trust",
    label: "ট্রাস্ট পিলার ৩: সাপোর্ট (Support Title)",
    type: "text",
    defaultBn: "চট্টগ্রাম এক্সক্লুসিভ সাপোর্ট",
    defaultEn: "Dedicated Chattogram Support",
    maxLength: 100,
  },
  home_trust_support_desc: {
    key: "home_trust_support_desc",
    page: "home",
    section: "trust",
    label: "ট্রাস্ট পিলার ৩: বিবরণী (Support Description)",
    type: "textarea",
    defaultBn: "জিইসি ও আগ্রাবাদ ডেস্ক থেকে সরাসরি সহায়তা। লেনদেন সংক্রান্ত আইনি ও ট্যাক্স পরামর্শের জন্য হটলাইনে যোগাযোগ করুন প্রতিদিন সকাল ৯টা - রাত ৮টা।",
    defaultEn: "Institutional support desks providing legal and procedural guidance.",
    maxLength: 300,
  },

  // ==========================================
  // ABOUT PAGE
  // ==========================================
  about_hero_title: {
    key: "about_hero_title",
    page: "about",
    section: "hero",
    label: "অ্যাবাউট হিরো শিরোনাম (About Hero Title)",
    type: "text",
    defaultBn: "চট্টগ্রামের প্রথম প্রাতিষ্ঠানিক ও বিশ্বস্ত ও যাচাইকৃত প্রপার্টি প্ল্যাটফর্ম",
    defaultEn: "Chattogram's Premier Institutional Property Platform",
    maxLength: 200,
  },
  about_hero_subtitle: {
    key: "about_hero_subtitle",
    page: "about",
    section: "hero",
    label: "অ্যাবাউট হিরো সাব-টাইটেল (About Hero Subtitle)",
    type: "textarea",
    defaultBn: "ঐতিহ্যবাহী ব্রোকারেজ সিন্ডিকেট মুক্ত, স্বচ্ছ ও যাচাইকৃত রেকর্ড সম্বলিত রিয়েল এস্টেট নেটওয়ার্ক।",
    defaultEn: "Transparent, verified record real estate network free from speculative brokerage.",
    maxLength: 300,
  },
  about_mission_title: {
    key: "about_mission_title",
    page: "about",
    section: "mission",
    label: "আমাদের মিশন শিরোনাম (Mission Title)",
    type: "text",
    defaultBn: "আমাদের মূল লক্ষ্য",
    defaultEn: "Our Core Mission",
    maxLength: 100,
  },
  about_mission_desc: {
    key: "about_mission_desc",
    page: "about",
    section: "mission",
    label: "আমাদের মিশন বিবরণী (Mission Description)",
    type: "textarea",
    defaultBn: "চট্টগ্রামের ক্রেতা, বিক্রেতা ও কর্পোরেট ডেভেলপারদের জন্য একটি নিরাপদ, তথ্যনির্ভর ও স্বচ্ছ প্রপার্টি লেনদেনের পরিবেশ নিশ্চিত করা যেখানে অযৌক্তিক ব্রোকারেজ ও জাল রেকর্ডের সুযোগ নেই।",
    defaultEn: "Ensuring secure, data-backed and transparent property transactions for buyers, sellers and developers in Chattogram.",
    maxLength: 500,
  },
  about_vision_title: {
    key: "about_vision_title",
    page: "about",
    section: "vision",
    label: "আমাদের ভিশন শিরোনাম (Vision Title)",
    type: "text",
    defaultBn: "আমাদের ভিশন",
    defaultEn: "Our Vision",
    maxLength: 100,
  },
  about_vision_desc: {
    key: "about_vision_desc",
    page: "about",
    section: "vision",
    label: "আমাদের ভিশন বিবরণী (Vision Description)",
    type: "textarea",
    defaultBn: "সম্পূর্ণ ডিজিটাল ও স্বয়ংক্রিয় ভেরিফিকেশনের মাধ্যমে চট্টগ্রামের প্রপার্টি মার্কেটকে আধুনিকায়ন করা।",
    defaultEn: "Modernizing Chattogram real estate through digital automation and verified chain of custody.",
    maxLength: 400,
  },
  about_core_values_title: {
    key: "about_core_values_title",
    page: "about",
    section: "values",
    label: "আমাদের অঙ্গীকার শিরোনাম (Values Title)",
    type: "text",
    defaultBn: "আমাদের অঙ্গীকার",
    defaultEn: "Our Commitments",
    maxLength: 100,
  },
  about_core_values_desc: {
    key: "about_core_values_desc",
    page: "about",
    section: "values",
    label: "আমাদের অঙ্গীকার বিবরণী (Values Description)",
    type: "textarea",
    defaultBn: "শতভাগ গোপনীয়তা, নিখুঁত ডাটা ভেরিফিকেশন এবং ক্রেতা ও বিক্রেতার মাঝে সরাসরি সংযোগ।",
    defaultEn: "Strict privacy, verified data records, and direct verified bilateral deals.",
    maxLength: 400,
  },

  // ==========================================
  // CONTACT PAGE
  // ==========================================
  contact_hero_title: {
    key: "contact_hero_title",
    page: "contact",
    section: "hero",
    label: "যোগাযোগ হিরো শিরোনাম (Contact Hero Title)",
    type: "text",
    defaultBn: "আমাদের সাথে সরাসরি যোগাযোগ করুন",
    defaultEn: "Connect Directly With Our Desk",
    maxLength: 150,
  },
  contact_hero_subtitle: {
    key: "contact_hero_subtitle",
    page: "contact",
    section: "hero",
    label: "যোগাযোগ হিরো সাব-টাইটেল (Contact Hero Subtitle)",
    type: "textarea",
    defaultBn: "চট্টগ্রামের চাদঁগাও হেড অফিস বা হটলাইনে সরাসরি যোগাযোগ করে আপনার প্রপার্টি সংক্রান্ত যেকোনো তথ্য ও সহায়তা নিন।",
    defaultEn: "Reach our Chandgaon head office or direct hotlines for institutional property inquiries.",
    maxLength: 300,
  },
  contact_form_title: {
    key: "contact_form_title",
    page: "contact",
    section: "form",
    label: "বার্তা ফর্ম শিরোনাম (Contact Form Title)",
    type: "text",
    defaultBn: "সরাসরি বার্তা পাঠান",
    defaultEn: "Send Direct Inquiry",
    maxLength: 100,
  },
  contact_form_desc: {
    key: "contact_form_desc",
    page: "contact",
    section: "form",
    label: "বার্তা ফর্ম সাব-টাইটেল (Contact Form Subtitle)",
    type: "textarea",
    defaultBn: "আপনার জিজ্ঞাসা বা মতামত লিখে জমা দিন। আমাদের সাপোর্ট টিম দ্রুত যোগাযোগ করবে।",
    defaultEn: "Submit your inquiry or verification request. Our support desk will reach out promptly.",
    maxLength: 300,
  },

  // ==========================================
  // BUYER & DEVELOPER GUIDES
  // ==========================================
  buyer_guide_hero_title: {
    key: "buyer_guide_hero_title",
    page: "buyer-guide",
    section: "hero",
    label: "বায়ার গাইড শিরোনাম (Buyer Guide Title)",
    type: "text",
    defaultBn: "ক্রেতাদের জন্য সম্পূর্ণ নির্দেশিকা",
    defaultEn: "Comprehensive Buyer Guide",
    maxLength: 150,
  },
  buyer_guide_hero_subtitle: {
    key: "buyer_guide_hero_subtitle",
    page: "buyer-guide",
    section: "hero",
    label: "বায়ার গাইড সাব-টাইটেল (Buyer Guide Subtitle)",
    type: "textarea",
    defaultBn: "নিরাপদে জমি বা ফ্ল্যাট কেনার ৫টি অপরিহার্য ধাপ ও PropertyDesk এর প্রাতিষ্ঠানিক নিরাপত্তা পলিসি।",
    defaultEn: "Essential steps to securely purchasing verified land or apartments in Chattogram.",
    maxLength: 300,
  },
  buyer_guide_content: {
    key: "buyer_guide_content",
    page: "buyer-guide",
    section: "body",
    label: "বায়ার গাইড পূর্ণ বিবরণী (Buyer Guide Safe Longtext)",
    type: "longtext",
    defaultBn: `# ক্রেতাদের জন্য ৫টি অপরিহার্য নিরাপত্তা ধাপ

## ধাপ ১: চাহিদা নির্ভুলভাবে পোস্ট করুন
আপনার কাঙ্ক্ষিত বাজেট, এলাকা (যেমন নাসিরাবাদ, খুলশী বা জিইসি) এবং পরিমাপ নির্ধারণ করে রিকোয়ারমেন্ট পোস্ট করুন।

## ধাপ ২: ম্যাচিং ফলাফল পর্যালোচনা
সিস্টেম স্বয়ংক্রিয়ভাবে আপনার চাহিদার সাথে মিলে যাওয়া প্রপার্টিগুলো নোটিফিকেশনের মাধ্যমে অবহিত করবে।

## ধাপ ৩: সাইট ভিজিট শিডিউল
অ্যাডমিন প্রতিনিধির উপস্থিতিতে সরাসরি প্রপার্টি ভিজিট সম্পন্ন করুন। কোনো অযাচিত ব্রোকার ছাড়া সরাসরি লোকেশন যাচাই করুন।

## ধাপ ৪: মূল দলিল ও ঠিকানা যাচাই
সিএস, আরএস ও বিএস রেকর্ডের মিল পরীক্ষা করতে PropertyDesk এর প্রাতিষ্ঠানিক সহায়তা নিন।

## ধাপ ৫: নিরাপদ রেজিস্ট্রি ও বায়না
অ্যাডমিন রেগুলেটেড লিগ্যাল কাঠামোর মধ্য দিয়ে বায়না ও ফাইনাল রেজিস্ট্রেশন সম্পন্ন করুন।`,
    defaultEn: `# Five Essential Steps for Secure Purchasing

## Step 1: Submit Your Requirements
Specify your target area, budget and land size.

## Step 2: Review Match Results
Our matching engine alerts you when matching assets are available.

## Step 3: Schedule Admin-Supervised Site Visits
Inspect the property accompanied by authorized representatives.

## Step 4: Verify CS, RS and BS Records
Benefit from verified chain-of-custody document screening.

## Step 5: Direct Execution
Conclude safe bilateral legal execution without third-party harassment.`,
  },
  seller_guide_hero_title: {
    key: "seller_guide_hero_title",
    page: "seller-guide",
    section: "hero",
    label: "সেলার গাইড শিরোনাম (Seller Guide Title)",
    type: "text",
    defaultBn: "প্রপার্টি ও জমি বিক্রেতা নির্দেশিকা",
    defaultEn: "Property & Land Seller Guide",
    maxLength: 150,
  },
  seller_guide_hero_subtitle: {
    key: "seller_guide_hero_subtitle",
    page: "seller-guide",
    section: "hero",
    label: "সেলার গাইড সাব-টাইটেল (Seller Guide Subtitle)",
    type: "textarea",
    defaultBn: "গোপনীয়তা রক্ষা করে সঠিক মূল্যে ও নিরাপদে প্রপার্টি বিক্রির প্রাতিষ্ঠানিক ধাপসমূহ।",
    defaultEn: "Step-by-step institutional guide for secure, high-value property selling in Chattogram.",
    maxLength: 300,
  },
  seller_guide_body: {
    key: "seller_guide_body",
    page: "seller-guide",
    section: "body",
    label: "সেলার গাইড পূর্ণ বিবরণী (Seller Guide Body)",
    type: "longtext",
    defaultBn: `# বিক্রেতাদের জন্য ৫টি প্রাতিষ্ঠানিক নিরাপত্তা ও সফলতার ধাপ

## ধাপ ১: প্রপার্টি নির্ভুলভাবে রেজিস্টার করুন
আপনার ফ্ল্যাট, প্লট বা জমির বিবরণ জমা দিন। গোপনীয়তার স্বার্থে আপনার নাম ও সঠিক ঠিকানা জনসম্মুখে প্রকাশ করা হয় না।

## ধাপ ২: ডকুমেন্ট ভেরিফিকেশন ও লিগ্যাল স্ক্রিনিং
মূল দলিল, Title & Deed কাগজপত্র ও খারিজ কাগজপত্রের কপি যাচাই করে PropertyDesk ভেরিফাইড সিল যুক্ত করুন।

## ধাপ ৩: প্রকৃত ও অর্থলগ্নিকারী ক্রেতাদের সাথে ম্যাচিং
অযাচিত ব্রোকার ও অনর্থক ফোন কলের ঝামেলা ছাড়া শুধুমাত্র ভেরিফাইড ক্রেতাদের সাথেই সরাসরি সংযোগ তৈরি করা হয়।

## ধাপ ৪: নির্ধারিত সময়ে সাইট পরিদর্শন
অ্যাডমিন প্রতিনিধির তত্ত্বাবধানে ক্রেতার ভিজিট পরিচালিত হয়, যাতে আপনার প্রপার্টির পূর্ণ নিরাপত্তা বজায় থাকে।

## ধাপ ৫: স্বচ্ছ বায়না ও নিরাপদে চুক্তি সম্পাদন
আইনগত পরামর্শ ও নিরাপদ বায়না কাঠামোর মাধ্যমে ঝামেলামুক্ত হস্তান্তর ও পেমেন্ট নিষ্পত্তি করুন।`,
    defaultEn: `# Five Key Steps for Secure & Successful Property Selling

## Step 1: Submit Property Details Confidentially
Submit your land or apartment specifications. For maximum security, your exact address and personal contacts are strictly hidden.

## Step 2: Document Verification & Due Diligence
Verify origin title deeds, Title & Deed Khatiyan, and mutation records to receive the PropertyDesk Verified Badge.

## Step 3: Direct Matching with Pre-screened Buyers
Skip unwanted broker spam and connect directly with authenticated, high-intent buyers and investors.

## Step 4: Admin-Supervised Site Visits
Inspections are coordinated under official supervision to maintain the seller's security and privacy.

## Step 5: Safe Bayna Agreement & Transparent Handover
Finalize safe token agreements and legal handover with structured escrow and legal advisory support.`,
  },
  seller_guide_content: {
    key: "seller_guide_content",
    page: "seller-guide",
    section: "body",
    label: "সেলার গাইড বিবরণী বিকল্প (Seller Guide Content)",
    type: "longtext",
    defaultBn: `# বিক্রেতাদের জন্য ৫টি প্রাতিষ্ঠানিক নিরাপত্তা ও সফলতার ধাপ

## ধাপ ১: প্রপার্টি নির্ভুলভাবে রেজিস্টার করুন
আপনার ফ্ল্যাট, প্লট বা জমির বিবরণ জমা দিন। গোপনীয়তার স্বার্থে আপনার নাম ও সঠিক ঠিকানা জনসম্মুখে প্রকাশ করা হয় না।

## ধাপ ২: ডকুমেন্ট ভেরিফিকেশন ও লিগ্যাল স্ক্রিনিং
মূল দলিল, Title & Deed কাগজপত্র ও খারিজ কাগজপত্রের কপি যাচাই করে PropertyDesk ভেরিফাইড সিল যুক্ত করুন।

## ধাপ ৩: প্রকৃত ও অর্থলগ্নিকারী ক্রেতাদের সাথে ম্যাচিং
অযাচিত ব্রোকার ও অনর্থক ফোন কলের ঝামেলা ছাড়া শুধুমাত্র ভেরিফাইড ক্রেতাদের সাথেই সরাসরি সংযোগ তৈরি করা হয়।

## ধাপ ৪: নির্ধারিত সময়ে সাইট পরিদর্শন
অ্যাডমিন প্রতিনিধির তত্ত্বাবধানে ক্রেতার ভিজিট পরিচালিত হয়, যাতে আপনার প্রপার্টির পূর্ণ নিরাপত্তা বজায় থাকে।

## ধাপ ৫: স্বচ্ছ বায়না ও নিরাপদে চুক্তি সম্পাদন
আইনগত পরামর্শ ও নিরাপদ বায়না কাঠামোর মাধ্যমে ঝামেলামুক্ত হস্তান্তর ও পেমেন্ট নিষ্পত্তি করুন।`,
    defaultEn: `# Five Key Steps for Secure & Successful Property Selling

## Step 1: Submit Property Details Confidentially
Submit your land or apartment specifications. For maximum security, your exact address and personal contacts are strictly hidden.

## Step 2: Document Verification & Due Diligence
Verify origin title deeds, Title & Deed Khatiyan, and mutation records to receive the PropertyDesk Verified Badge.

## Step 3: Direct Matching with Pre-screened Buyers
Skip unwanted broker spam and connect directly with authenticated, high-intent buyers and investors.

## Step 4: Admin-Supervised Site Visits
Inspections are coordinated under official supervision to maintain the seller's security and privacy.

## Step 5: Safe Bayna Agreement & Transparent Handover
Finalize safe token agreements and legal handover with structured escrow and legal advisory support.`,
  },
  developer_guide_hero_title: {
    key: "developer_guide_hero_title",
    page: "developer-guide",
    section: "hero",
    label: "ডেভেলপার গাইড শিরোনাম (Developer Guide Title)",
    type: "text",
    defaultBn: "ডেভেলপার ও ল্যান্ড ডেভেলপমেন্ট নির্দেশিকা",
    defaultEn: "Institutional Developer & JV Guide",
    maxLength: 150,
  },
  developer_guide_hero_subtitle: {
    key: "developer_guide_hero_subtitle",
    page: "developer-guide",
    section: "hero",
    label: "ডেভেলপার গাইড সাব-টাইটেল (Developer Guide Subtitle)",
    type: "textarea",
    defaultBn: "যৌথ মূলধনী চুক্তি (JV Model) ও জমি অধিগ্রহণে PropertyDesk এর প্রাতিষ্ঠানিক ফ্রেমওয়ার্ক।",
    defaultEn: "Joint venture structuring and direct landowner acquisition matrix.",
    maxLength: 300,
  },
  developer_guide_content: {
    key: "developer_guide_content",
    page: "developer-guide",
    section: "body",
    label: "ডেভেলপার গাইড পূর্ণ বিবরণী (Developer Guide Safe Longtext)",
    type: "longtext",
    defaultBn: `# চট্টগ্রামের শীর্ষ ডেভেলপারদের জন্য সরাসরি জমি সংগ্রহের মডেল

## প্রাতিষ্ঠানিক অংশীদারিত্ব
EPIC, BTI, CPDL সহ শীর্ষ ডেভেলপারদের জন্য PropertyDesk একটি বিশেষায়িত ইনস্টিটিউশনাল এক্সচেঞ্জ হিসেবে কাজ করে।

## জেভি (Joint Venture 50:50) ফ্রেমওয়ার্ক
মালিকদের সাথে সাইনিং মানি, রেশিও এবং হ্যান্ডওভার পিরিয়ডের স্বচ্ছ খসড়া চুক্তির মাধ্যমে জটিলতাহীন প্রকল্প শুরু করুন।

## গোপনীয়তা ও সরাসরি আলোচনা
কোনো মধ্যস্বত্বভোগী ছাড়া জমি মালিকের সাথে কর্পোরেট মিটিং টেবিলে সরাসরি সমঝোতা করুন।`,
    defaultEn: `# Direct Land Procurement Model for Leading Developers

## Institutional Partnership
Facilitating direct tie-ups with leading developers including EPIC, BTI, and CPDL.

## JV 50:50 Structuring
Transparent negotiation on signing money, sharing ratios, and handover timelines.

## Confidential Direct Dealmaking
Direct bilateral executive boardroom alignment without intermediary interference.`,
  },

  // ==========================================
  // POST PROPERTY & POST REQUIREMENT
  // ==========================================
  post_property_hero_title: {
    key: "post_property_hero_title",
    page: "post-property",
    section: "intro",
    label: "পোস্ট প্রপার্টি শিরোনাম (Post Property Title)",
    type: "text",
    defaultBn: "আপনার প্রপার্টি পোস্ট করুন",
    defaultEn: "List Your Property Securely",
    maxLength: 150,
  },
  post_property_hero_subtitle: {
    key: "post_property_hero_subtitle",
    page: "post-property",
    section: "intro",
    label: "পোস্ট প্রপার্টি বিবরণী (Post Property Subtitle)",
    type: "textarea",
    defaultBn: "মালিকের নাম, ফোন ও সংবেদনশীল তথ্য সম্পূর্ণ গোপন রেখে যাচাইকৃত ক্রেতাদের নিকট আপনার প্রপার্টি উপস্থাপন করুন।",
    defaultEn: "Present your property to verified institutional buyers with complete privacy protection.",
    maxLength: 300,
  },
  post_requirement_hero_title: {
    key: "post_requirement_hero_title",
    page: "post-requirement",
    section: "intro",
    label: "চাহিদা পোস্ট শিরোনাম (Post Demand Title)",
    type: "text",
    defaultBn: "আপনার কাঙ্ক্ষিত প্রপার্টি চাহিদা জমা দিন",
    defaultEn: "Submit Property Procurement Requirement",
    maxLength: 150,
  },
  post_requirement_hero_subtitle: {
    key: "post_requirement_hero_subtitle",
    page: "post-requirement",
    section: "intro",
    label: "চাহিদা পোস্ট বিবরণী (Post Demand Subtitle)",
    type: "textarea",
    defaultBn: "আপনার পছন্দের লোকেশন, বাজেট ও আয়তন নির্ধারণ করে চাহিদা জমা দিন। আমাদের প্ল্যাটফর্ম উপযুক্ত প্রপার্টির সাথে স্বয়ংক্রিয় ম্যাচিং করাবে।",
    defaultEn: "Define preferred location, budget, and size parameters for automated matching.",
    maxLength: 300,
  },

  // ==========================================
  // AUTH (LOGIN, REGISTER, RESEND PASSWORD)
  // ==========================================
  login_title: {
    key: "login_title",
    page: "auth",
    section: "login",
    label: "লগইন শিরোনাম (Login Title)",
    type: "text",
    defaultBn: "প্ল্যাটফর্মে প্রবেশ করুন",
    defaultEn: "Sign In to Your Account",
    maxLength: 100,
  },
  login_subtitle: {
    key: "login_subtitle",
    page: "auth",
    section: "login",
    label: "লগইন সাব-টাইটেল (Login Subtitle)",
    type: "text",
    defaultBn: "আপনার অনুমোদিত মোবাইল নম্বর ও ৬ অক্ষরের পাসওয়ার্ড দিয়ে লগইন করুন।",
    defaultEn: "Enter your registered mobile number and 6-character Password.",
    maxLength: 200,
  },
  login_helper: {
    key: "login_helper",
    page: "auth",
    section: "login",
    label: "লগইন হেল্পার টেক্সট (Login Helper Text)",
    type: "textarea",
    defaultBn: "আপনার পাসওয়ার্ড ভুলে গেছেন? 'নতুন পাসওয়ার্ড চান' লিংকে ক্লিক করে নতুন পাসওয়ার্ড সংগ্রহ করুন।",
    defaultEn: "Forgot Password? Click 'Request New Password' to receive an instant verification code.",
    maxLength: 250,
  },
  register_title: {
    key: "register_title",
    page: "auth",
    section: "register",
    label: "রেজিস্ট্রেশন শিরোনাম (Register Title)",
    type: "text",
    defaultBn: "নতুন অ্যাকাউন্ট রেজিস্ট্রেশন",
    defaultEn: "New Account Registration",
    maxLength: 100,
  },
  register_subtitle: {
    key: "register_subtitle",
    page: "auth",
    section: "register",
    label: "রেজিস্ট্রেশন সাব-টাইটেল (Register Subtitle)",
    type: "text",
    defaultBn: "সঠিক তথ্য প্রদান করুন। অ্যাডমিন অনুমোদনের পর এসএমএসের মাধ্যমে আপনার লগইন পাসওয়ার্ড প্রদান করা হবে।",
    defaultEn: "Submit your details. Your secure login Password will be sent via SMS after admin review.",
    maxLength: 200,
  },
  register_helper: {
    key: "register_helper",
    page: "auth",
    section: "register",
    label: "রেজিস্ট্রেশন নির্দেশিকা (Registration Guidance)",
    type: "textarea",
    defaultBn: "রেজিস্ট্রেশনের পর অ্যাডমিন স্ক্রিনিংয়ে সর্বোচ্চ ২৪ ঘণ্টা সময় লাগতে পারে। অনুমোদনের পর এসএমএসে পাসওয়ার্ড পৌঁছে যাবে।",
    defaultEn: "Admin approval takes up to 24 hours. Your Password will arrive via SMS upon approval.",
    maxLength: 300,
  },
  resend_pin_title: {
    key: "resend_pin_title",
    page: "auth",
    section: "resend_pin",
    label: "পাসওয়ার্ড রিসেট শিরোনাম (Resend Password Title)",
    type: "text",
    defaultBn: "পাসওয়ার্ড রিসেট বা পুনর্প্রেরণ",
    defaultEn: "Request New Login Password",
    maxLength: 100,
  },
  resend_pin_subtitle: {
    key: "resend_pin_subtitle",
    page: "auth",
    section: "resend_pin",
    label: "পাসওয়ার্ড রিসেট সাব-টাইটেল (Resend Password Subtitle)",
    type: "text",
    defaultBn: "আপনার রেজিস্টার্ড মোবাইল নম্বরে নতুন পাসওয়ার্ড পাঠানো হবে।",
    defaultEn: "A new secure alphanumeric Password will be sent to your registered mobile number.",
    maxLength: 200,
  },

  // ==========================================
  // TERMS & PRIVACY (LONGTEXT WITH SAFE MARKDOWN)
  // ==========================================
  terms_title: {
    key: "terms_title",
    page: "legal",
    section: "terms",
    label: "শর্তাবলী শিরোনাম (Terms Title)",
    type: "text",
    defaultBn: "শর্তাবলী ও নীতিমালা (Terms of Service)",
    defaultEn: "Terms of Service",
    maxLength: 150,
  },
  terms_body: {
    key: "terms_body",
    page: "legal",
    section: "terms",
    label: "শর্তাবলী মূল বক্তব্য (Terms Body Safe Longtext)",
    type: "longtext",
    defaultBn: `# PropertyDesk প্ল্যাটফর্ম ব্যবহারের নিয়মাবলী ও নীতিমালা

## ১. ভূমিকা ও কার্যপরিধি
PropertyDesk (প্রপার্টিডেস্ক) চট্টগ্রামের একটি প্রাতিষ্ঠানিক রিয়েল এস্টেট ও জমি বিনিময় নেটওয়ার্ক। প্ল্যাটফর্মটি ব্যবহারের মাধ্যমে ব্যবহারকারী স্বীকার করছেন যে তিনি প্ল্যাটফর্মের গোপনীয়তা নীতি ও সত্যতা যাচাই নীতি মেনে চলবেন।

## ২. সত্যতা ও দায়বদ্ধতা
- লিস্টিং প্রদানকারী জমি বা প্রপার্টির প্রকৃত মালিক বা অনুমোদিত প্রতিনিধি হতে হবে।
- কোনো মিথ্যা তথ্য, ভুয়া রেকর্ড বা বিভ্রান্তিকর মূল্য উল্লেখ করা যাবে না।
- প্ল্যাটফর্মে কোনো প্রকার অননুমোদিত ছবি আপলোড বা প্রচার সম্পূর্ণ নিষিদ্ধ।

## ৩. গোপনীয়তা রক্ষা
মালিকের সংবেদনশীল তথ্য (যেমন: ঠিকানা, কাগজপত্র বা সরাসরি ফোন নম্বর) কেবল উভয় পক্ষের প্রাথমিক সমঝোতা ও অ্যাডমিন অনুমোদনের পর সীমিত পরিসরে প্রদান করা হবে।

## ৪. আইনগত বাধ্যবাধকতা
সকল লেনদেন গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের রেজিস্ট্রি আইন এবং বিদ্যমান কর নীতিমালা অনুসারে পরিচালিত হবে।`,
    defaultEn: `# PropertyDesk Terms of Service

## 1. Scope & Acceptance
PropertyDesk operates as an institutional real estate exchange matrix in Chattogram. By accessing the site, users agree to all terms and conditions.

## 2. Accuracy of Representation
All listing submissions must reflect true ownership or authorized representation. Fraudulent records will lead to immediate deactivation.

## 3. Privacy Safeguards
Private dag numbers and owner contacts remain strictly confidential until verified bilateral escrow alignment.

## 4. Legal Compliance
All transactions adhere to laws of the People's Republic of Bangladesh.`,
  },
  privacy_title: {
    key: "privacy_title",
    page: "legal",
    section: "privacy",
    label: "প্রাইভেসি পলিসি শিরোনাম (Privacy Title)",
    type: "text",
    defaultBn: "গোপনীয়তা নীতিমালা (Privacy Policy)",
    defaultEn: "Privacy Policy",
    maxLength: 150,
  },
  privacy_body: {
    key: "privacy_body",
    page: "legal",
    section: "privacy",
    label: "প্রাইভেসি পলিসি মূল বক্তব্য (Privacy Body Safe Longtext)",
    type: "longtext",
    defaultBn: `# PropertyDesk গোপনীয়তা নীতিমালা

## ১. ডাটা সুরক্ষা অঙ্গীকার
আমরা ব্যবহারকারীদের তথ্যের পূর্ণ গোপনীয়তা রক্ষায় প্রতিশ্রুতিবদ্ধ। ব্যবহারকারীর মোবাইল নম্বর, জাতীয় পরিচয়পত্র বা মালিকানা সংক্রান্ত সংবেদনশীল নথি কোনোভাবেই তৃতীয় পক্ষের কাছে বিক্রয় বা প্রকাশ্যে উন্মুক্ত করা হয় না।

## ২. পিন ও নিরাপত্তা
ব্যবহারকারীর অ্যাকাউন্টের ৬ অক্ষরের আলফানিউমেরিক পিন সম্পূর্ণ এনক্রিপ্টেড (PBKDF2) অবস্থায় সংরক্ষিত থাকে। আমাদের সাপোর্ট টিম বা ডেভেলপারদেরও আপনার পিন দেখার ক্ষমতা নেই।

## ৩. ইমেজ ও প্রপার্টি সুরক্ষা
জনসাধারণের সামনে প্রপার্টির কোনো রিয়েল ছবি বা ব্যক্তিগত নথি প্রকাশ করা হয় না। কেবল অনুমোদিত অ্যাডমিন স্ক্রিনে ভেরিফিকেশনের জন্য ছবি ও নথি সাময়িক সংরক্ষিত থাকে।

## ৪. আপনার অধিকার
আপনি যেকোনো সময় আপনার ব্যক্তিগত তথ্য হালনাগাদ বা অ্যাকাউন্ট নিষ্ক্রিয় করার জন্য অ্যাডমিন সাপোর্ট ডেস্কে আবেদন করতে পারেন।`,
    defaultEn: `# PropertyDesk Privacy Policy

## 1. Data Protection Commitment
We are committed to absolute data confidentiality. Mobile numbers and ownership records are never sold or publicly displayed.

## 2. Cryptographic PIN Security
All authentication credentials utilize PBKDF2 hashing. Plaintext PINs are never stored or logged.

## 3. Zero Public Image Disclosure
No property photographs or sensitive title deeds are published in public view.

## 4. User Rights
Users maintain the right to review account data or request profile deactivation.`,
  },

  // ==========================================
  // SMS MESSAGE TEMPLATES (WITH ALLOWED PLACEHOLDERS)
  // ==========================================
  sms_template_registration_pending: {
    key: "sms_template_registration_pending",
    page: "sms",
    section: "templates",
    label: "এসএমএস: রেজিস্ট্রেশন জমা নোটিশ",
    type: "textarea",
    defaultBn: "ধন্যবাদ {name}। PropertyDesk এ আপনার রেজিস্ট্রেশন জমা হয়েছে। অ্যাডমিন অনুমোদনের পর পাসওয়ার্ড পাঠানো হবে।",
    defaultEn: "Thank you {name}. Your PropertyDesk registration is received. Password will be sent upon approval.",
    allowedPlaceholders: ["{name}", "{mobile}"],
    maxLength: 160,
  },
  sms_template_account_approved: {
    key: "sms_template_account_approved",
    page: "sms",
    section: "templates",
    label: "এসএমএস: অ্যাকাউন্ট অনুমোদন ও পাসওয়ার্ড",
    type: "textarea",
    defaultBn: "অভিনন্দন {name}! PropertyDesk অ্যাকাউন্ট অনুমোদিত হয়েছে। আপনার লগইন পাসওয়ার্ড: {pin}। propertydesk.mehediit.com এ লগইন করুন।",
    defaultEn: "Congrats {name}! Your PropertyDesk account is approved. Your login Password is: {pin}.",
    allowedPlaceholders: ["{name}", "{pin}"],
    maxLength: 160,
  },
  sms_template_account_rejected: {
    key: "sms_template_account_rejected",
    page: "sms",
    section: "templates",
    label: "এসএমএস: অ্যাকাউন্ট প্রত্যাখ্যান নোটিশ",
    type: "textarea",
    defaultBn: "প্রিয় {name}, আপনার PropertyDesk আবেদনটি অনুমোদন করা সম্ভব হয়নি। কারণ: {reason}।",
    defaultEn: "Dear {name}, your PropertyDesk registration could not be approved. Reason: {reason}.",
    allowedPlaceholders: ["{name}", "{reason}"],
    maxLength: 160,
  },
  sms_template_pin_reset: {
    key: "sms_template_pin_reset",
    page: "sms",
    section: "templates",
    label: "এসএমএস: নতুন পাসওয়ার্ড প্রেরন",
    type: "textarea",
    defaultBn: "PropertyDesk এ আপনার নতুন লগইন পাসওয়ার্ড: {pin}। পাসওয়ার্ডটি গোপন রাখুন।",
    defaultEn: "Your new PropertyDesk login Password is: {pin}. Keep it confidential.",
    allowedPlaceholders: ["{name}", "{pin}"],
    maxLength: 160,
  },
  sms_template_match_alert: {
    key: "sms_template_match_alert",
    page: "sms",
    section: "templates",
    label: "এসএমএস: নতুন প্রপার্টি ম্যাচ অ্যালার্ট",
    type: "textarea",
    defaultBn: "PropertyDesk এ আপনার জন্য নতুন প্রপার্টি ম্যাচ পাওয়া গেছে ({property_code})। বিস্তারিত জানতে লগইন করুন।",
    defaultEn: "A new property match ({property_code}) is available for you on PropertyDesk.",
    allowedPlaceholders: ["{name}", "{property_code}"],
    maxLength: 160,
  },
  sms_template_visit_confirmed: {
    key: "sms_template_visit_confirmed",
    page: "sms",
    section: "templates",
    label: "এসএমএস: ভিজিট সময়সূচী নিশ্চিত",
    type: "textarea",
    defaultBn: "PropertyDesk: আপনার প্রপার্টি ভিজিট সময়সূচী নিশ্চিত হয়েছে ({visit_date})। সময়মতো উপস্থিত থাকুন।",
    defaultEn: "PropertyDesk: Your property visit has been confirmed for {visit_date}.",
    allowedPlaceholders: ["{name}", "{visit_date}"],
    maxLength: 160,
  },
  sms_template_offer_received: {
    key: "sms_template_offer_received",
    page: "sms",
    section: "templates",
    label: "এসএমএস: নতুন অফার পাওয়ার নোটিশ",
    type: "textarea",
    defaultBn: "PropertyDesk: আপনার প্রপার্টির জন্য নতুন অফার এসেছে। বিস্তারিত দেখতে অ্যাকাউন্টে লগইন করুন।",
    defaultEn: "PropertyDesk: A new formal offer has been received for your property. Login to inspect.",
    allowedPlaceholders: ["{name}", "{property_code}"],
    maxLength: 160,
  },
};

export const PAGE_GROUPS = [
  { id: "home", label: "হোম পেজ (Home Page)" },
  { id: "header", label: "হেডার ও মেন্যু (Header & Menu)" },
  { id: "footer", label: "ফুটার ও আইনি তথ্য (Footer)" },
  { id: "about", label: "আমাদের সম্পর্কে (About Us)" },
  { id: "contact", label: "যোগাযোগ পৃষ্ঠা (Contact Us)" },
  { id: "buyer-guide", label: "বায়ার গাইড (Buyer Guide)" },
  { id: "developer-guide", label: "ডেভেলপার গাইড (Developer Guide)" },
  { id: "post-property", label: "পোস্ট প্রপার্টি (Post Property)" },
  { id: "post-requirement", label: "পোস্ট রিকোয়ারমেন্ট (Post Demand)" },
  { id: "auth", label: "লগইন ও রেজিস্ট্রেশন (Auth & Password)" },
  { id: "legal", label: "শর্তাবলী ও প্রাইভেসি (Terms & Privacy)" },
  { id: "sms", label: "এসএমএস টেমপ্লেট (SMS Templates)" },
  { id: "site", label: "সাইট মেটাডাটা (Site Metadata)" },
] as const;

export function getRegistryItem(key: string): ContentRegistryItem | undefined {
  return CONTENT_REGISTRY[key];
}

export function getAllRegistryItems(): ContentRegistryItem[] {
  return Object.values(CONTENT_REGISTRY);
}

export function getRegistryItemsByPage(page: string): ContentRegistryItem[] {
  return Object.values(CONTENT_REGISTRY).filter((item) => item.page === page);
}


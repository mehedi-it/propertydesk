#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const now = Date.now();
const oneHour = 3600 * 1000;
const oneDay = 24 * oneHour;

const lines = [];

lines.push(`-- LOCAL DEMO ONLY - NEVER APPLY TO PRODUCTION`);
lines.push(`-- Generated comprehensive demo dataset with DEMO-PRIVATE-<n> markers`);
lines.push(``);

// 1. USERS & PROFILES
lines.push(`-- ============================================================================`);
lines.push(`-- 1. USERS (5 AGENTS, 8 OWNERS, 5 BUYERS, 2 DEVELOPERS)`);
lines.push(`-- NOTE: Owners and agents have NO pin_credentials per SRS requirements.`);
lines.push(`-- ============================================================================`);

// 5 Agents
const agents = [
  { id: "demo_usr_agent_epic", mobile: "+8801311000001", name: "আরিফুল ইসলাম (EPIC Agent)", compId: "comp_epic", compName: "EPIC Properties Limited", lic: "AGT-EPIC-2024", exp: 6 },
  { id: "demo_usr_agent_bti", mobile: "+8801311000002", name: "মাহমুদ হাসান (BTI Agent)", compId: "comp_bti", compName: "Building Technology & Ideas (bti)", lic: "AGT-BTI-2024", exp: 8 },
  { id: "demo_usr_agent_cpdl", mobile: "+8801311000003", name: "তানভীর মোরশেদ (CPDL Agent)", compId: "comp_cpdl", compName: "CPDL Real Estate", lic: "AGT-CPDL-2024", exp: 5 },
  { id: "demo_usr_agent_oth1", mobile: "+8801311000004", name: "জহিরুল হক (Independent Agent 1)", compId: "comp_other", compName: "Independent / Private Brokerage", lic: "AGT-IND-01", exp: 4 },
  { id: "demo_usr_agent_oth2", mobile: "+8801311000005", name: "ফারজানা ববি (Independent Agent 2)", compId: "comp_other", compName: "Independent / Private Brokerage", lic: "AGT-IND-02", exp: 7 },
];

for (const a of agents) {
  lines.push(`INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('${a.id}', '${a.mobile}', '${a.name}', 'agent', 'approved', 'bn', ${now - 30 * oneDay}, ${now - 30 * oneDay});`);
  lines.push(`INSERT OR IGNORE INTO agent_profiles (id, user_id, company_id, company_name, agent_license, experience_years, created_at, updated_at) VALUES ('demo_prof_${a.id}', '${a.id}', '${a.compId}', '${a.compName}', '${a.lic}', ${a.exp}, ${now - 30 * oneDay}, ${now - 30 * oneDay});`);
}

// 8 Owners (Sellers) - NO pin_credentials
const owners = [
  { id: "demo_usr_owner_1", mobile: "+8801312000001", name: "মোঃ রফিকুল ইসলাম (Owner 1)" },
  { id: "demo_usr_owner_2", mobile: "+8801312000002", name: "মোসাম্মৎ সুলতানা রাজিয়া (Owner 2)" },
  { id: "demo_usr_owner_3", mobile: "+8801312000003", name: "প্রকৌশলী একেএম শামসুল আলম (Owner 3)" },
  { id: "demo_usr_owner_4", mobile: "+8801312000004", name: "আলহাজ্ব বোরহান উদ্দিন (Owner 4)" },
  { id: "demo_usr_owner_5", mobile: "+8801312000005", name: "ডাঃ শিরীন আক্তার (Owner 5)" },
  { id: "demo_usr_owner_6", mobile: "+8801312000006", name: "ব্যবসায়ী মোস্তফা কামাল (Owner 6)" },
  { id: "demo_usr_owner_7", mobile: "+8801312000007", name: "এডভোকেট মোজাম্মেল হক (Owner 7)" },
  { id: "demo_usr_owner_8", mobile: "+8801312000008", name: "সৈয়দ নুরুল হুদা (Owner 8)" },
];

for (const o of owners) {
  lines.push(`INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('${o.id}', '${o.mobile}', '${o.name}', 'seller', 'approved', 'bn', ${now - 25 * oneDay}, ${now - 25 * oneDay});`);
}

// 5 Buyers
const buyers = [
  { id: "demo_usr_buyer_1", mobile: "+8801313000001", name: "তানজিম আহমেদ (Buyer 1)" },
  { id: "demo_usr_buyer_2", mobile: "+8801313000002", name: "নাসরীন জাহান (Buyer 2)" },
  { id: "demo_usr_buyer_3", mobile: "+8801313000003", name: "ব্যারিস্টার তারেক চৌধুরী (Buyer 3)" },
  { id: "demo_usr_buyer_4", mobile: "+8801313000004", name: "ড. শফিকুর রহমান (Buyer 4)" },
  { id: "demo_usr_buyer_5", mobile: "+8801313000005", name: "সাকিব আল মাহমুদ (Buyer 5)" },
];

for (const b of buyers) {
  lines.push(`INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('${b.id}', '${b.mobile}', '${b.name}', 'buyer', 'approved', 'bn', ${now - 20 * oneDay}, ${now - 20 * oneDay});`);
}

// 2 Developers
const devs = [
  { id: "demo_usr_dev_1", mobile: "+8801314000001", name: "বেঙ্গল বে হোল্ডিংস (Developer 1)", compName: "Bengal Bay Holdings Ltd.", contact: "ইঞ্জিনিয়ার নাজমুল হাসান" },
  { id: "demo_usr_dev_2", mobile: "+8801314000002", name: "চিটাগং সিটি হোমস (Developer 2)", compName: "Chattogram City Homes Ltd.", contact: "মেহেদী জামান" },
];

for (const d of devs) {
  lines.push(`INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('${d.id}', '${d.mobile}', '${d.name}', 'developer', 'approved', 'bn', ${now - 20 * oneDay}, ${now - 20 * oneDay});`);
  lines.push(`INSERT OR IGNORE INTO developer_profiles (id, user_id, company_name, contact_person, office_address, experience, description, created_at, updated_at) VALUES ('demo_prof_${d.id}', '${d.id}', '${d.compName}', '${d.contact}', 'Agrabad C/A, Chattogram', '15 Years', 'শীর্ষস্থানীয় রিয়েল এস্টেট ও জয়েন্ট ভেঞ্চার ডেভেলপার', ${now - 20 * oneDay}, ${now - 20 * oneDay});`);
}

// 2. PROPERTIES (24 PROPERTIES)
lines.push(``);
lines.push(`-- ============================================================================`);
lines.push(`-- 2. PROPERTIES (24 LISTINGS: 10 FLATS, 6 LANDS, 4 BUILDINGS, 4 DEVELOPMENTS)`);
lines.push(`-- Mix: 16 active, 4 pending_review, 2 sold, 2 soft-deleted`);
lines.push(`-- Every listing contains strict DEMO-PRIVATE-<n> markers across private columns`);
lines.push(`-- ============================================================================`);

const propertiesData = [
  // 10 Flats: 2 Nasirabad, 2 Panchlaish, 2 Khulshi, 2 Agrabad, 1 Halishahar, 1 Chandgaon
  // Mix: 3-bed 1450 sqft, 4-bed 2100 sqft, 2-bed 980 sqft; prices 75 lakh to 3.2 crore
  {
    num: 1, catId: "apartment", cat: "apartment", areaId: "nasirabad", areaName: "নাসিরাবাদ হাউজিং সোসাইটি", upazila: "Panchlaish",
    sizeVal: 1450, unit: "sqft", sizeSqft: 1450, price: 12500000, status: "active", deleted: null,
    desc: "নাসিরাবাদ হাউজিং সোসাইটিতে ৩ বেডরুম ও ৩ বাথরুমের দক্ষিণমুখী খোলামেলা ব্র্যান্ড নিউ ফ্ল্যাট। আধুনিক ফিটিংস, জেনারেটর ব্যাকআপ, সার্বক্ষণিক নিরাপত্তা ও প্রশস্ত লিফট সুবিধা সংবলিত।",
    road: 30, facing: "দক্ষিণমুখী", corner: 1, purpose: "sale", ownerId: "demo_usr_owner_1", agentId: "demo_usr_agent_epic"
  },
  {
    num: 2, catId: "apartment", cat: "apartment", areaId: "nasirabad", areaName: "নাসিরাবাদ হাউজিং সোসাইটি", upazila: "Panchlaish",
    sizeVal: 2100, unit: "sqft", sizeSqft: 2100, price: 21000000, status: "active", deleted: null,
    desc: "নাসিরাবাদে আধুনিক আর্কিটেকচারে নির্মিত ৪ বেডরুমের লাক্সারি অ্যাপার্টমেন্ট। প্রতিটি রুমে পর্যাপ্ত আলো-বাতাস, ৩টি মাস্টার বেডরুম, ডাবল ব্যালকনি এবং ২টি ডেডিকেটেড কার পার্কিং সুবিধা।",
    road: 40, facing: "পূর্বমুখী", corner: 0, purpose: "sale", ownerId: "demo_usr_owner_2", agentId: "demo_usr_agent_bti"
  },
  {
    num: 3, catId: "apartment", cat: "apartment", areaId: "panchlaish", areaName: "পাঁচলাইশ আ/এ", upazila: "Panchlaish",
    sizeVal: 1450, unit: "sqft", sizeSqft: 1450, price: 13500000, status: "active", deleted: null,
    desc: "পাঁচলাইশ আবাসিক এলাকায় মনোরম ও শান্ত পরিবেশে ৩ বেডরুমের অভিজাত ফ্ল্যাট। আধুনিক কমিউনিটি হল, বাচ্চাদের খেলার জায়গা ও উন্নত অগ্নিনির্বাপণ ব্যবস্থা সম্পন্ন কনডোমিয়াম প্রকল্প।",
    road: 35, facing: "দক্ষিণমুখী", corner: 1, purpose: "sale", ownerId: "demo_usr_owner_3", agentId: "demo_usr_agent_cpdl"
  },
  {
    num: 4, catId: "apartment", cat: "apartment", areaId: "panchlaish", areaName: "পাঁচলাইশ আ/এ", upazila: "Panchlaish",
    sizeVal: 980, unit: "sqft", sizeSqft: 980, price: 8500000, status: "active", deleted: null,
    desc: "পাঁচলাইশের কেন্দ্রস্থলে ছোট পরিবারের জন্য চমৎকার ২ বেডরুম ও ২ বাথরুমের রেডি ফ্ল্যাট। স্কুল ও হাসপাতালের কাছে চমৎকার যোগাযোগ ব্যবস্থা।",
    road: 25, facing: "উত্তরমুখী", corner: 0, purpose: "sale", ownerId: "demo_usr_owner_4", agentId: "demo_usr_agent_oth1"
  },
  {
    num: 5, catId: "apartment", cat: "apartment", areaId: "khulshi", areaName: "খুলশী", upazila: "Khulshi",
    sizeVal: 2100, unit: "sqft", sizeSqft: 2100, price: 28000000, status: "active", deleted: null,
    desc: "অভিজাত খুলশী আবাসিক এলাকায় প্রিমিয়াম ক্যাটাগরির ৪ বেডরুমের সুপার লাক্সারি অ্যাপার্টমেন্ট। রুফটপ সুইমিং পুল, জিমনেসিয়াম, সম্পূর্ণ ইম্পোর্টেড ফিটিংস এবং উচ্চমানের সিকিউরিটি।",
    road: 40, facing: "দক্ষিণ-পূর্বমুখী", corner: 1, purpose: "sale", ownerId: "demo_usr_owner_5", agentId: "demo_usr_agent_bti"
  },
  {
    num: 6, catId: "apartment", cat: "apartment", areaId: "khulshi", areaName: "খুলশী", upazila: "Khulshi",
    sizeVal: 1450, unit: "sqft", sizeSqft: 1450, price: 19500000, status: "active", deleted: null,
    desc: "খুলশীতে সবুজ ও ছায়াঘেরা পরিবেশে আধুনিক ৩ বেডরুমের ফ্ল্যাট। প্রশস্ত কিচেন, সার্ভেন্ট রুম ও বাথরুম সহ সুপরিকল্পিত লেআউট।",
    road: 30, facing: "দক্ষিণমুখী", corner: 0, purpose: "sale", ownerId: "demo_usr_owner_6", agentId: "demo_usr_agent_epic"
  },
  {
    num: 7, catId: "apartment", cat: "apartment", areaId: "agrabad", areaName: "আগ্রাবাদ সি/এ", upazila: "Double Mooring",
    sizeVal: 1450, unit: "sqft", sizeSqft: 1450, price: 11000000, status: "active", deleted: null,
    desc: "আগ্রাবাদ সি/এ বাণিজ্যিক এলাকার নিকটবর্তী আবাসিক জোনে সুবিধাজনক ৩ বেডরুমের ফ্ল্যাট। ব্যাংক ও করপোরেট পেশাজীবীদের জন্য আদর্শ আবাসন।",
    road: 30, facing: "পশ্চিমমুখী", corner: 0, purpose: "sale", ownerId: "demo_usr_owner_7", agentId: "demo_usr_agent_oth2"
  },
  {
    num: 8, catId: "apartment", cat: "apartment", areaId: "agrabad", areaName: "আগ্রাবাদ সি/এ", upazila: "Double Mooring",
    sizeVal: 980, unit: "sqft", sizeSqft: 980, price: 7500000, status: "pending_review", deleted: null,
    desc: "আগ্রাবাদে সাশ্রয়ী মূল্যে ২ বেডরুমের কম্প্যাক্ট অ্যাপার্টমেন্ট। নবনির্মিত ভবন, বিদ্যুৎ ও পানির নিরবচ্ছিন্ন সংযোগ বিদ্যমান।",
    road: 20, facing: "পূর্বমুখী", corner: 0, purpose: "sale", ownerId: "demo_usr_owner_8", agentId: "demo_usr_agent_cpdl"
  },
  {
    num: 9, catId: "apartment", cat: "apartment", areaId: "halishahar", areaName: "হালিশহর এইচ/ই", upazila: "Halishahar",
    sizeVal: 1450, unit: "sqft", sizeSqft: 1450, price: 9500000, status: "active", deleted: null,
    desc: "হালিশহর এইচ/ই এলাকায় মনোরম পরিবেশে ৩ বেডরুমের খোলামেলা ফ্ল্যাট। প্রশস্ত রাস্তা ও নিকটবর্তী পার্ক সুবিধা সংবলিত সুন্দর আবাসন।",
    road: 30, facing: "দক্ষিণমুখী", corner: 1, purpose: "sale", ownerId: "demo_usr_owner_1", agentId: "demo_usr_agent_oth1"
  },
  {
    num: 10, catId: "apartment", cat: "apartment", areaId: "chandgaon", areaName: "চান্দগাঁও আ/এ", upazila: "Chandgaon",
    sizeVal: 2100, unit: "sqft", sizeSqft: 2100, price: 14500000, status: "sold", deleted: null,
    desc: "চান্দগাঁও আবাসিক এলাকায় ৪ বেডরুমের সুবিশাল ফ্ল্যাট। (প্রপার্টিটি সফলভাবে বিক্রয় সম্পন্ন হয়েছে)।",
    road: 30, facing: "দক্ষিণমুখী", corner: 0, purpose: "sale", ownerId: "demo_usr_owner_2", agentId: "demo_usr_agent_epic"
  },

  // 6 Lands: 2 Nasirabad, 2 Panchlaish, 1 Khulshi, 1 Halishahar; 3 to 10 katha; residential/commercial; 45L to 1.8Cr per katha
  {
    num: 11, catId: "residential-plot", cat: "residential-plot", areaId: "nasirabad", areaName: "নাসিরাবাদ হাউজিং সোসাইটি", upazila: "Panchlaish",
    sizeVal: 5, unit: "katha", sizeSqft: 3600, price: 32500000, status: "active", deleted: null,
    desc: "নাসিরাবাদ হাউজিং সোসাইটিতে ৫ কাঠার নিষ্কন্টক আবাসিক প্লট। ৪০ ফুট প্রশস্ত পিচঢালা সড়ক, সম্পূর্ণ প্রস্তুত বাউন্ডারি ও রাজউক/সিডিএ অনুমোদিত। প্রতি কাঠা ৬৫ লাখ টাকা।",
    road: 40, facing: "দক্ষিণমুখী", corner: 1, purpose: "sale", ownerId: "demo_usr_owner_3", agentId: "demo_usr_agent_bti"
  },
  {
    num: 12, catId: "commercial-plot", cat: "commercial-plot", areaId: "nasirabad", areaName: "নাসিরাবাদ হাউজিং সোসাইটি", upazila: "Panchlaish",
    sizeVal: 8, unit: "katha", sizeSqft: 5760, price: 120000000, status: "active", deleted: null,
    desc: "নাসিরাবাদের প্রধান সংযোগ সড়কের পাশে ৮ কাঠার অত্যন্ত আকর্ষণীয় বাণিজ্যিক প্লট। করপোরেট হেডকোয়ার্টার বা বাণিজ্যিক ভবনের জন্য আদর্শ। প্রতি কাঠা ১.৫ কোটি টাকা।",
    road: 60, facing: "পূর্বমুখী", corner: 1, purpose: "sale", ownerId: "demo_usr_owner_4", agentId: "demo_usr_agent_cpdl"
  },
  {
    num: 13, catId: "residential-plot", cat: "residential-plot", areaId: "panchlaish", areaName: "পাঁচলাইশ আ/এ", upazila: "Panchlaish",
    sizeVal: 4, unit: "katha", sizeSqft: 2880, price: 30000000, status: "active", deleted: null,
    desc: "পাঁচলাইশ আবাসিক এলাকায় ৪ কাঠার সুন্দর স্কয়ার সাইজের আবাসিক প্লট। একক মালিকানা, নিষ্কন্টক কাগজ ও নামজারি সম্পন্ন। প্রতি কাঠা ৭৫ লাখ টাকা।",
    road: 30, facing: "দক্ষিণমুখী", corner: 0, purpose: "sale", ownerId: "demo_usr_owner_5", agentId: "demo_usr_agent_epic"
  },
  {
    num: 14, catId: "residential-plot", cat: "residential-plot", areaId: "panchlaish", areaName: "পাঁচলাইশ আ/এ", upazila: "Panchlaish",
    sizeVal: 6, unit: "katha", sizeSqft: 4320, price: 48000000, status: "pending_review", deleted: null,
    desc: "পাঁচলাইশে ৬ কাঠার আকর্ষণীয় আবাসিক প্লট। নিরিবিলি পরিবেশ ও সকল নাগরিক সুবিধা সংবলিত। প্রতি কাঠা ৮০ লাখ টাকা।",
    road: 30, facing: "উত্তরমুখী", corner: 1, purpose: "sale", ownerId: "demo_usr_owner_6", agentId: "demo_usr_agent_oth1"
  },
  {
    num: 15, catId: "residential-plot", cat: "residential-plot", areaId: "khulshi", areaName: "খুলশী", upazila: "Khulshi",
    sizeVal: 10, unit: "katha", sizeSqft: 7200, price: 180000000, status: "active", deleted: null,
    desc: "ভিআইপি খুলশী হিলভিউ এলাকায় ১০ কাঠার প্রিমিয়াম আবাসিক প্লট। ভিআইপি রেসিডেন্স বা বাংলো নির্মাণের জন্য উপযুক্ত। প্রতি কাঠা ১.৮ কোটি টাকা।",
    road: 50, facing: "দক্ষিণমুখী", corner: 1, purpose: "sale", ownerId: "demo_usr_owner_7", agentId: "demo_usr_agent_bti"
  },
  {
    num: 16, catId: "residential-plot", cat: "residential-plot", areaId: "halishahar", areaName: "হালিশহর এইচ/ই", upazila: "Halishahar",
    sizeVal: 3, unit: "katha", sizeSqft: 2160, price: 13500000, status: "active", deleted: null,
    desc: "হালিশহর হাউজিং এস্টেটে ৩ কাঠার রেডি আবাসিক প্লট। গ্যাস, বিদ্যুৎ ও ওয়াসা সংযোগ সংলগ্ন। প্রতি কাঠা ৪৫ লাখ টাকা।",
    road: 25, facing: "পূর্বমুখী", corner: 0, purpose: "sale", ownerId: "demo_usr_owner_8", agentId: "demo_usr_agent_oth2"
  },

  // 4 Buildings: G+6 and G+8 residential/commercial in Agrabad and Nasirabad; prices 8 to 22 crore
  {
    num: 17, catId: "residential-building", cat: "residential-building", areaId: "nasirabad", areaName: "নাসিরাবাদ হাউজিং সোসাইটি", upazila: "Panchlaish",
    sizeVal: 12500, unit: "sqft", sizeSqft: 12500, price: 120000000, status: "active", deleted: null,
    desc: "নাসিরাবাদে জি+৬ তলা বিশিষ্ট সম্পূর্ণ নতুন আবাসিক ভবন। মোট ১২টি ইউনিট (প্রতি ফ্লোরে ২টি করে ফ্ল্যাট), লিফট, সাব-স্টেশন ও সিসিটিভি ক্যামেরা সংবলিত। মূল্য ১২ কোটি টাকা।",
    road: 35, facing: "দক্ষিণমুখী", corner: 1, purpose: "sale", ownerId: "demo_usr_owner_1", agentId: "demo_usr_agent_epic"
  },
  {
    num: 18, catId: "commercial-building", cat: "commercial-building", areaId: "agrabad", areaName: "আগ্রাবাদ সি/এ", upazila: "Double Mooring",
    sizeVal: 22000, unit: "sqft", sizeSqft: 22000, price: 220000000, status: "active", deleted: null,
    desc: "আগ্রাবাদ সি/এ বাণিজ্যিক এলাকার প্রাণকেন্দ্রে জি+৮ তলা আধুনিক বাণিজ্যিক ভবন। মাল্টি-লেভেল কার পার্কিং, কেন্দ্রীয় শীতাতপ নিয়ন্ত্রণ ব্যবস্থা ও লিফট সুবিধা। মূল্য ২২ কোটি টাকা।",
    road: 60, facing: "দক্ষিণ-পূর্বমুখী", corner: 1, purpose: "sale", ownerId: "demo_usr_owner_2", agentId: "demo_usr_agent_bti"
  },
  {
    num: 19, catId: "residential-building", cat: "residential-building", areaId: "agrabad", areaName: "আগ্রাবাদ সি/এ", upazila: "Double Mooring",
    sizeVal: 11000, unit: "sqft", sizeSqft: 11000, price: 95000000, status: "pending_review", deleted: null,
    desc: "আগ্রাবাদ আবাসিক জোনে জি+৬ তলা আবাসিক ভবন। নিয়মিত ভাড়াটিয়া সংবলিত চলমান ক্যাশফ্লো জেনারেটিং প্রপার্টি। মূল্য ৯.৫ কোটি টাকা।",
    road: 30, facing: "পূর্বমুখী", corner: 0, purpose: "sale", ownerId: "demo_usr_owner_3", agentId: "demo_usr_agent_oth1"
  },
  {
    num: 20, catId: "residential-building", cat: "residential-building", areaId: "nasirabad", areaName: "নাসিরাবাদ হাউজিং সোসাইটি", upazila: "Panchlaish",
    sizeVal: 10000, unit: "sqft", sizeSqft: 10000, price: 80000000, status: "inactive", deleted: now - 5 * oneDay,
    desc: "নাসিরাবাদে জি+৬ তলা আবাসিক ভবন। (সফট ডিলিটেড ডেমো প্রপার্টি)।",
    road: 25, facing: "উত্তরমুখী", corner: 0, purpose: "sale", ownerId: "demo_usr_owner_4", agentId: "demo_usr_agent_cpdl"
  },

  // 4 Developments: 10 to 30 katha plots suitable for developer joint-venture in Panchlaish and Khulshi
  {
    num: 21, catId: "development-land", cat: "development-land", areaId: "panchlaish", areaName: "পাঁচলাইশ আ/এ", upazila: "Panchlaish",
    sizeVal: 15, unit: "katha", sizeSqft: 10800, price: 0, status: "active", deleted: null,
    desc: "পাঁচলাইশ আবাসিক এলাকায় ১৫ কাঠার প্রশস্ত ফ্রন্টেজ সংবলিত প্রাইম ডেভেলপমেন্ট ল্যান্ড। স্বনামধন্য ডেভেলপারদের সাথে ৫০:৫০ অনুপাতে জয়েন্ট ভেঞ্চার চুক্তি আলোচনা সাপেক্ষ।",
    road: 40, facing: "দক্ষিণমুখী", corner: 1, purpose: "development", ownerId: "demo_usr_owner_5", agentId: "demo_usr_agent_bti"
  },
  {
    num: 22, catId: "development-land", cat: "development-land", areaId: "panchlaish", areaName: "পাঁচলাইশ আ/এ", upazila: "Panchlaish",
    sizeVal: 20, unit: "katha", sizeSqft: 14400, price: 0, status: "inactive", deleted: now - 10 * oneDay,
    desc: "পাঁচলাইশে ২০ কাঠার জয়েন্ট ভেঞ্চার উন্নয়ন জমি। (সফট ডিলিটেড ডেমো প্রপার্টি)।",
    road: 45, facing: "পূর্বমুখী", corner: 1, purpose: "development", ownerId: "demo_usr_owner_6", agentId: "demo_usr_agent_epic"
  },
  {
    num: 23, catId: "development-land", cat: "development-land", areaId: "khulshi", areaName: "খুলশী", upazila: "Khulshi",
    sizeVal: 30, unit: "katha", sizeSqft: 21600, price: 0, status: "pending_review", deleted: null,
    desc: "খুলশী ভিআইপি এলাকায় ৩০ কাঠার সুবিশাল জমি কনডোমিয়াম ও লাক্সারি প্রজেক্ট ডেভেলপমেন্টের জন্য উপযুক্ত। প্রশস্ত রোড ও মনোরম পরিবেশ।",
    road: 50, facing: "দক্ষিণমুখী", corner: 1, purpose: "development", ownerId: "demo_usr_owner_7", agentId: "demo_usr_agent_cpdl"
  },
  {
    num: 24, catId: "development-land", cat: "development-land", areaId: "khulshi", areaName: "খুলশী", upazila: "Khulshi",
    sizeVal: 12, unit: "katha", sizeSqft: 8640, price: 0, status: "sold", deleted: null,
    desc: "খুলশী এলাকায় ১২ কাঠার জমি জয়েন্ট ভেঞ্চারে সফলভাবে চুক্তি সম্পন্ন হয়েছে।",
    road: 35, facing: "দক্ষিণমুখী", corner: 0, purpose: "development", ownerId: "demo_usr_owner_8", agentId: "demo_usr_agent_oth2"
  },
];

for (const p of propertiesData) {
  const propId = `demo_prop_${2000 + p.num}`;
  const displayId = `PROP-${2000 + p.num}`;
  const autoLabel = `${p.catId === 'apartment' ? 'ফ্ল্যাট / অ্যাপার্টমেন্ট' : p.catId === 'residential-plot' ? 'আবাসিক প্লট' : p.catId === 'commercial-plot' ? 'বাণিজ্যিক প্লট' : p.catId === 'residential-building' ? 'আবাসিক ভবন' : p.catId === 'commercial-building' ? 'বাণিজ্যিক ভবন' : 'উন্নয়ন উপযোগী জমি (JV)'}, ${p.sizeVal} ${p.unit === 'sqft' ? 'বর্গফুট' : 'কাঠা'}, ${p.areaName}`;
  
  lines.push(`INSERT OR IGNORE INTO properties (`);
  lines.push(`  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,`);
  lines.push(`  private_title, auto_label, division, district, upazila, area, area_id,`);
  lines.push(`  block, road_no, sector, full_address,`);
  lines.push(`  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,`);
  lines.push(`  description, road_width, facing, corner, condition, utilities, legal_status,`);
  lines.push(`  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at`);
  lines.push(`) VALUES (`);
  lines.push(`  '${propId}', '${displayId}', '${p.ownerId}', '${p.agentId}', '${p.catId}', '${p.cat}', '${p.purpose}',`);
  lines.push(`  'DEMO-PRIVATE-TITLE-${p.num}', '${autoLabel}', 'Chattogram', 'Chattogram', '${p.upazila}', '${p.areaName}', '${p.areaId}',`);
  lines.push(`  'DEMO-PRIVATE-BLOCK-${p.num}', 'DEMO-PRIVATE-ROAD-${p.num}', 'DEMO-PRIVATE-SECTOR-${p.num}', 'DEMO-PRIVATE-ADDRESS-${p.num}, রোড DEMO-PRIVATE-ROAD-${p.num}, ${p.areaName}',`);
  lines.push(`  ${p.sizeVal}, '${p.unit}', ${p.sizeSqft}, ${p.price}, 'total', 1, 7777777,`);
  lines.push(`  '${p.desc.replace(/'/g, "''")}', ${p.road}, '${p.facing}', ${p.corner}, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',`);
  lines.push(`  'verified', '${p.agentId}', 'DEMO-PRIVATE-NOTE-${p.num}', 'DEMO-PRIVATE-NOTES-${p.num}', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', '${p.status}', ${now - (25 - p.num) * oneDay}, ${now - (25 - p.num) * oneDay}, ${p.deleted ? p.deleted : 'NULL'}`);
  lines.push(`);`);

  // Field values with private markers
  lines.push(`INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_${propId}_owner', '${propId}', 'owner_name', 'DEMO-PRIVATE-OWNER-${p.num}', 'string', 1, ${now}, ${now});`);
  lines.push(`INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_${propId}_notes', '${propId}', 'internal_notes', 'DEMO-PRIVATE-NOTES-${p.num}', 'string', 1, ${now}, ${now});`);
}

// 3. REQUIREMENTS (10 BUYER, 3 DEVELOPER)
lines.push(``);
lines.push(`-- ============================================================================`);
lines.push(`-- 3. REQUIREMENTS (10 BUYER REQS: 7 ACTIVE, 2 MATCHED, 1 FULFILLED; 3 DEV REQS)`);
lines.push(`-- ============================================================================`);

const buyerReqs = [
  { num: 1, buyerId: "demo_usr_buyer_1", cat: "apartment", catId: "apartment", areas: '["nasirabad","panchlaish"]', bMax: 15000000, sMin: 1200, sMax: 1600, unit: "sqft", sqftMin: 1200, sqftMax: 1600, status: "active" },
  { num: 2, buyerId: "demo_usr_buyer_2", cat: "apartment", catId: "apartment", areas: '["khulshi"]', bMax: 30000000, sMin: 1800, sMax: 2400, unit: "sqft", sqftMin: 1800, sqftMax: 2400, status: "active" },
  { num: 3, buyerId: "demo_usr_buyer_3", cat: "residential-plot", catId: "residential-plot", areas: '["nasirabad"]', bMax: 40000000, sMin: 4, sMax: 7, unit: "katha", sqftMin: 2880, sqftMax: 5040, status: "active" },
  { num: 4, buyerId: "demo_usr_buyer_4", cat: "residential-plot", catId: "residential-plot", areas: '["panchlaish","khulshi"]', bMax: 200000000, sMin: 8, sMax: 12, unit: "katha", sqftMin: 5760, sqftMax: 8640, status: "active" },
  { num: 5, buyerId: "demo_usr_buyer_5", cat: "commercial-building", catId: "commercial-building", areas: '["agrabad"]', bMax: 250000000, sMin: 15000, sMax: 25000, unit: "sqft", sqftMin: 15000, sqftMax: 25000, status: "active" },
  { num: 6, buyerId: "demo_usr_buyer_1", cat: "apartment", catId: "apartment", areas: '["agrabad","halishahar"]', bMax: 12000000, sMin: 1200, sMax: 1500, unit: "sqft", sqftMin: 1200, sqftMax: 1500, status: "active" },
  { num: 7, buyerId: "demo_usr_buyer_2", cat: "residential-plot", catId: "residential-plot", areas: '["halishahar"]', bMax: 18000000, sMin: 3, sMax: 5, unit: "katha", sqftMin: 2160, sqftMax: 3600, status: "active" },
  { num: 8, buyerId: "demo_usr_buyer_3", cat: "apartment", catId: "apartment", areas: '["nasirabad"]', bMax: 14000000, sMin: 1300, sMax: 1600, unit: "sqft", sqftMin: 1300, sqftMax: 1600, status: "active" }, // matched
  { num: 9, buyerId: "demo_usr_buyer_4", cat: "residential-building", catId: "residential-building", areas: '["nasirabad"]', bMax: 150000000, sMin: 10000, sMax: 15000, unit: "sqft", sqftMin: 10000, sqftMax: 15000, status: "active" }, // matched
  { num: 10, buyerId: "demo_usr_buyer_5", cat: "apartment", catId: "apartment", areas: '["chandgaon"]', bMax: 16000000, sMin: 1800, sMax: 2200, unit: "sqft", sqftMin: 1800, sqftMax: 2200, status: "fulfilled" }, // fulfilled
];

for (const r of buyerReqs) {
  const reqId = `demo_breq_${r.num}`;
  const dispId = `REQ-B-${100 + r.num}`;
  lines.push(`INSERT OR IGNORE INTO buyer_requirements (id, display_id, buyer_id, category, category_id, areas, budget_mode, budget_max, size_mode, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min, comments, status, created_at, updated_at) VALUES ('${reqId}', '${dispId}', '${r.buyerId}', '${r.cat}', '${r.catId}', '${r.areas}', 'total', ${r.bMax}, 'range', ${r.sMin}, ${r.sMax}, '${r.unit}', ${r.sqftMin}, ${r.sqftMax}, 20, 'DEMO-PRIVATE-REQ-NOTE-${r.num}', '${r.status}', ${now - (20 - r.num) * oneDay}, ${now - (20 - r.num) * oneDay});`);
}

// 3 Developer Requirements (Land joint venture, Panchlaish/Khulshi, 15-40 katha)
const devReqs = [
  { num: 1, devId: "demo_usr_dev_1", comp: "Bengal Bay Holdings Ltd.", areas: '["panchlaish","khulshi"]', sMin: 15, sMax: 25, sqftMin: 10800, sqftMax: 18000, ratio: "50:50" },
  { num: 2, devId: "demo_usr_dev_2", comp: "Chattogram City Homes Ltd.", areas: '["khulshi"]', sMin: 20, sMax: 40, sqftMin: 14400, sqftMax: 28800, ratio: "52:48" },
  { num: 3, devId: "demo_usr_dev_1", comp: "Bengal Bay Holdings Ltd.", areas: '["panchlaish"]', sMin: 15, sMax: 30, sqftMin: 10800, sqftMax: 21600, ratio: "50:50" },
];

for (const dr of devReqs) {
  const reqId = `demo_dreq_${dr.num}`;
  const dispId = `REQ-D-${100 + dr.num}`;
  lines.push(`INSERT OR IGNORE INTO developer_requirements (id, display_id, developer_id, company_name, areas, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min, frontage_min, land_type, ratio, owner_terms, legal_needs, status, created_at, updated_at) VALUES ('${reqId}', '${dispId}', '${dr.devId}', '${dr.comp}', '${dr.areas}', ${dr.sMin}, ${dr.sMax}, 'katha', ${dr.sqftMin}, ${dr.sqftMax}, 30, 60, 'উঁচু ও নিষ্কন্টক জমি', '${dr.ratio}', '৫০% সাইনিং মানি আলোচনা সাপেক্ষ', 'সিডিএ ক্লিয়ারেন্স ও নিষ্কন্টক খতিয়ান আবশ্যক', 'active', ${now - 15 * oneDay}, ${now - 15 * oneDay});`);
}

// 4. MATCHES (6 BUYER MATCHES, 2 DEVELOPER MATCHES)
lines.push(``);
lines.push(`-- ============================================================================`);
lines.push(`-- 4. MATCHES (6 BUYER MATCHES: 2 APPROVED, 2 NEW, 1 REJECTED, 1 NOTIFIED; 2 DEV MATCHES)`);
lines.push(`-- ============================================================================`);

const matchesData = [
  // Buyer matches
  { id: "demo_mat_b_1", kind: "buyer_property", reqId: "demo_breq_1", propId: "demo_prop_2001", type: "exact", score: 95, status: "approved", note: "বাজেট, এরিয়া এবং ফ্ল্যাটের মাপ ১০০% সামঞ্জস্যপূর্ণ" },
  { id: "demo_mat_b_2", kind: "buyer_property", reqId: "demo_breq_2", propId: "demo_prop_2005", type: "exact", score: 92, status: "approved", note: "খুলশী অভিজাত জোনে ক্লায়েন্টের চাহিদামাফিক প্রিমিয়াম ফ্ল্যাট" },
  { id: "demo_mat_b_3", kind: "buyer_property", reqId: "demo_breq_3", propId: "demo_prop_2011", type: "exact", score: 88, status: "new", note: "নাসিরাবাদে ৫ কাঠার রেডি প্লট বাজেটের মধ্যে" },
  { id: "demo_mat_b_4", kind: "buyer_property", reqId: "demo_breq_6", propId: "demo_prop_2007", type: "partial", score: 78, status: "new", note: "আগ্রাবাদে সাইজ মিলেছে, রাস্তার প্রশস্ততা যাচাইযোগ্য" },
  { id: "demo_mat_b_5", kind: "buyer_property", reqId: "demo_breq_4", propId: "demo_prop_2013", type: "partial", score: 62, status: "rejected", note: "বাজেটের চেয়ে বেশি এবং সাইজ সামান্য ছোট" },
  { id: "demo_mat_b_6", kind: "buyer_property", reqId: "demo_breq_8", propId: "demo_prop_2003", type: "exact", score: 90, status: "notified", note: "ক্রেতাকে নোটিফিকেশন পাঠানো হয়েছে ও ভিজিট নির্ধারণের জন্য অপেক্ষমাণ" },

  // Developer matches
  { id: "demo_mat_d_1", kind: "developer_land", reqId: "demo_dreq_1", propId: "demo_prop_2021", type: "exact", score: 96, status: "approved", note: "পাঁচলাইশে ১৫ কাঠার জয়েন্ট ভেঞ্চার জমি ডেভেলপারের শতভাগ পছন্দের" },
  { id: "demo_mat_d_2", kind: "developer_land", reqId: "demo_dreq_2", propId: "demo_prop_2023", type: "exact", score: 85, status: "new", note: "খুলশীতে ৩০ কাঠার বৃহৎ প্রকল্প" },
];

for (const m of matchesData) {
  lines.push(`INSERT OR IGNORE INTO matches (id, kind, requirement_id, property_id, type, score, status, review_note, created_at, updated_at) VALUES ('${m.id}', '${m.kind}', '${m.reqId}', '${m.propId}', '${m.type}', ${m.score}, '${m.status}', '${m.note}', ${now - 10 * oneDay}, ${now - 10 * oneDay});`);
}

// 5. SITE VISITS (4 VISITS ON APPROVED MATCHES: 1 REQUESTED, 1 SCHEDULED/CONFIRMED, 1 COMPLETED, 1 CANCELLED)
lines.push(``);
lines.push(`-- ============================================================================`);
lines.push(`-- 5. SITE VISITS & STATUS HISTORY`);
lines.push(`-- ============================================================================`);

const visitsData = [
  { id: "demo_vis_1", propId: "demo_prop_2001", buyerId: "demo_usr_buyer_1", reqId: "demo_breq_1", date: "2026-11-08", time: "11:00 AM", status: "requested", assigned: "demo_usr_agent_epic", notes: "ক্রেতা শনিবার সকালে সাইট ভিজিট করতে আগ্রহী" },
  { id: "demo_vis_2", propId: "demo_prop_2005", buyerId: "demo_usr_buyer_2", reqId: "demo_breq_2", date: "2026-11-05", time: "03:30 PM", status: "confirmed", assigned: "demo_usr_agent_bti", notes: "এজেন্ট ও ক্রেতার সাথে সময় চূড়ান্ত হয়েছে" },
  { id: "demo_vis_3", propId: "demo_prop_2011", buyerId: "demo_usr_buyer_3", reqId: "demo_breq_3", date: "2026-10-28", time: "04:00 PM", status: "completed", assigned: "demo_usr_agent_bti", notes: "ভিজিট সম্পন্ন, ক্রেতা সন্তুষ্ট এবং অফার দিতে আগ্রহী" },
  { id: "demo_vis_4", propId: "demo_prop_2003", buyerId: "demo_usr_buyer_1", reqId: "demo_breq_1", date: "2026-10-22", time: "10:00 AM", status: "cancelled", assigned: "demo_usr_agent_cpdl", notes: "ক্রেতার ব্যক্তিগত ব্যস্ততার কারণে বাতিল করা হয়েছে" },
];

for (const v of visitsData) {
  lines.push(`INSERT OR IGNORE INTO visits (id, property_id, buyer_id, requirement_id, preferred_date, preferred_time, assigned_user_id, status, notes, created_at, updated_at) VALUES ('${v.id}', '${v.propId}', '${v.buyerId}', '${v.reqId}', '${v.date}', '${v.time}', '${v.assigned}', '${v.status}', '${v.notes}', ${now - 8 * oneDay}, ${now - 8 * oneDay});`);
  lines.push(`INSERT OR IGNORE INTO visit_status_history (id, visit_id, old_status, new_status, changed_by_user_id, note, created_at, updated_at) VALUES ('demo_vsh_${v.id}', '${v.id}', 'requested', '${v.status}', '${v.assigned}', '${v.notes}', ${now - 7 * oneDay}, ${now - 7 * oneDay});`);
}

// 6. OFFERS (3 OFFERS ON ONE PROPERTY SHOWING COUNTER-OFFER HISTORY, 1 ACCEPTED)
lines.push(``);
lines.push(`-- ============================================================================`);
lines.push(`-- 6. OFFERS (3 APPEND-ONLY OFFERS ON DEMO_PROP_2001, 1 ACCEPTED)`);
lines.push(`-- ============================================================================`);

lines.push(`INSERT OR IGNORE INTO offers (id, property_id, buyer_id, proposed_price, counter_offer, notes, status, offer_date, created_at, updated_at) VALUES ('demo_off_1', 'demo_prop_2001', 'demo_usr_buyer_1', 10500000, 11800000, 'প্রাথমিক অফার ১ কোটি ৫ লাখ টাকা', 'countered', '2026-10-15', ${now - 14 * oneDay}, ${now - 14 * oneDay});`);
lines.push(`INSERT OR IGNORE INTO offers (id, property_id, buyer_id, proposed_price, counter_offer, notes, status, offer_date, created_at, updated_at) VALUES ('demo_off_2', 'demo_prop_2001', 'demo_usr_buyer_1', 11200000, 11500000, 'সংশোধিত অফার ১ কোটি ১২ লাখ টাকা', 'countered', '2026-10-18', ${now - 11 * oneDay}, ${now - 11 * oneDay});`);
lines.push(`INSERT OR IGNORE INTO offers (id, property_id, buyer_id, proposed_price, counter_offer, notes, status, offer_date, created_at, updated_at) VALUES ('demo_off_3', 'demo_prop_2001', 'demo_usr_buyer_1', 11500000, NULL, 'চূড়ান্ত অফার ১ কোটি ১৫ লাখ টাকা উভয় পক্ষ কর্তৃক গৃহীত', 'accepted', '2026-10-20', ${now - 9 * oneDay}, ${now - 9 * oneDay});`);

// 7. DEALS (2 DEALS: 1 IN_PROGRESS AT LEGAL_VETTING, 1 COMPLETED)
lines.push(``);
lines.push(`-- ============================================================================`);
lines.push(`-- 7. DEALS & DEAL STATUS HISTORY (2 DEALS: 1 IN_PROGRESS, 1 COMPLETED)`);
lines.push(`-- ============================================================================`);

lines.push(`INSERT OR IGNORE INTO deals (id, property_id, buyer_id, status, final_price, closing_date, notes, created_at, updated_at) VALUES ('demo_deal_1', 'demo_prop_2001', 'demo_usr_buyer_1', 'in_progress', 11500000, '2026-11-20', 'আইনগত দলিলপত্র যাচাই ও খতিয়ান ভেরিফিকেশন চলমান', ${now - 8 * oneDay}, ${now - 8 * oneDay});`);
lines.push(`INSERT OR IGNORE INTO deal_status_history (id, deal_id, old_status, new_status, changed_by_user_id, notes, created_at, updated_at) VALUES ('demo_dsh_1_1', 'demo_deal_1', 'pending', 'document_verification', 'demo_usr_agent_epic', 'দলিলপত্র যাচাই শুরু হয়েছে', ${now - 8 * oneDay}, ${now - 8 * oneDay});`);
lines.push(`INSERT OR IGNORE INTO deal_status_history (id, deal_id, old_status, new_status, changed_by_user_id, notes, created_at, updated_at) VALUES ('demo_dsh_1_2', 'demo_deal_1', 'document_verification', 'in_progress', 'demo_usr_agent_epic', 'আইনগত মতামত ইতিবাচক, চুক্তি সম্পাদন প্রক্রিয়াধীন', ${now - 4 * oneDay}, ${now - 4 * oneDay});`);

lines.push(`INSERT OR IGNORE INTO deals (id, property_id, buyer_id, status, final_price, closing_date, notes, created_at, updated_at) VALUES ('demo_deal_2', 'demo_prop_2010', 'demo_usr_buyer_2', 'completed', 14200000, '2026-10-25', 'রেজিস্ট্রেশন ও দখল হস্তান্তর সফলভাবে সম্পন্ন হয়েছে', ${now - 20 * oneDay}, ${now - 20 * oneDay});`);
lines.push(`INSERT OR IGNORE INTO deal_status_history (id, deal_id, old_status, new_status, changed_by_user_id, notes, created_at, updated_at) VALUES ('demo_dsh_2_1', 'demo_deal_2', 'in_progress', 'completed', 'demo_usr_agent_epic', 'রেজিস্ট্রি সম্পন্ন ও চাবি হস্তান্তর', ${now - 10 * oneDay}, ${now - 10 * oneDay});`);

// 8. NOTIFICATIONS & SMS LOGS
lines.push(``);
lines.push(`-- ============================================================================`);
lines.push(`-- 8. NOTIFICATIONS & SMS LOGS`);
lines.push(`-- ============================================================================`);

const notifs = [
  { id: "demo_notif_1", userId: "demo_usr_buyer_1", event: "match_found", title: "নতুন ম্যাচ পাওয়া গেছে!", body: "আপনার চাহিদামাফিক নাসিরাবাদে একটি আকর্ষণীয় ফ্ল্যাট তালিকাভুক্ত হয়েছে।" },
  { id: "demo_notif_2", userId: "demo_usr_buyer_2", event: "visit_confirmed", title: "সাইট ভিজিট নিশ্চিত হয়েছে", body: "আগামী ৫ নভেম্বর খুলশী প্রপার্টি ভিজিটের জন্য সময় নির্ধারিত হয়েছে।" },
  { id: "demo_notif_3", userId: "demo_usr_buyer_1", event: "offer_accepted", title: "আপনার অফার গৃহীত হয়েছে!", body: "প্রপার্টি PROP-2001 এর বিপরীতে আপনার অফার ১ কোটি ১৫ লাখ টাকা অনুমোদিত হয়েছে।" },
  { id: "demo_notif_4", userId: "demo_usr_buyer_2", event: "deal_completed", title: "ডিল সম্পন্ন হয়েছে", body: "চান্দগাঁও ফ্ল্যাটের রেজিস্ট্রি ও ডিল সফলভাবে সম্পন্ন হয়েছে।" },
];

for (const n of notifs) {
  lines.push(`INSERT OR IGNORE INTO notifications (id, user_id, event, title, body, created_at, updated_at) VALUES ('${n.id}', '${n.userId}', '${n.event}', '${n.title}', '${n.body}', ${now - 5 * oneDay}, ${now - 5 * oneDay});`);
}

const smsList = [
  { id: "demo_sms_1", to: "+8801313000001", event: "match_alert", msg: "PropertyDesk: Apnar requirement REQ-B-101 er jonno notun match pawa geche. Details dekhte login korun." },
  { id: "demo_sms_2", to: "+8801313000002", event: "visit_schedule", msg: "PropertyDesk: Apnar site visit 05 Nov 03:30 PM e Khulshi property te confirm kora hoyeche." },
  { id: "demo_sms_3", to: "+8801313000001", event: "offer_accepted", msg: "PropertyDesk: Abhinandan! Property PROP-2001 er jonno apnar offer grohito hoyeche." },
  { id: "demo_sms_4", to: "+8801313000002", event: "deal_completed", msg: "PropertyDesk: Deal shofolbhabe shompurno hoyeche. Dhonnobad amader sathe thakar jonno." },
];

for (const s of smsList) {
  lines.push(`INSERT OR IGNORE INTO sms_logs (id, recipient, event, message_masked, status, retry_count, sent_at, created_at, updated_at) VALUES ('${s.id}', '${s.to}', '${s.event}', '${s.msg.replace(/'/g, "''")}', 'sent', 0, ${now - 4 * oneDay}, ${now - 4 * oneDay}, ${now - 4 * oneDay});`);
}

const outputPath = path.resolve(process.cwd(), "db/demo-content.sql");
fs.writeFileSync(outputPath, lines.join("\n") + "\n", "utf8");
console.log(`Successfully generated demo content: ${outputPath} (${lines.length} lines)`);

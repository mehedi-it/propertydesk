export type NavItem = {
  label: string;
  labelBn: string;
  href: string;
  icon: string;
  children?: NavItem[];
};

export type NavGroup = {
  title: string;
  titleBn: string;
  items: NavItem[];
};

export function getBuyerNav(): NavGroup[] {
  return [
    {
      title: "Menu",
      titleBn: "মেনু",
      items: [
        { label: "Overview", labelBn: "ওভারভিউ", href: "/buyer", icon: "home" },
        { label: "Search", labelBn: "খুঁজুন", href: "/buyer/search", icon: "search" },
        { label: "Requirements", labelBn: "চাহিদা", href: "/buyer/requirements", icon: "assignment" },
        { label: "Matches", labelBn: "ম্যাচ", href: "/buyer/matches", icon: "track_changes" },
        { label: "Wishlist", labelBn: "ইচ্ছা তালিকা", href: "/buyer/wishlist", icon: "favorite" },
        { label: "Recent", labelBn: "সাম্প্রতিক", href: "/buyer/recent", icon: "schedule" },
        { label: "Visits", labelBn: "ভিজিট", href: "/buyer/visits", icon: "calendar_month" },
        { label: "Notifications", labelBn: "বিজ্ঞপ্তি", href: "/buyer/notifications", icon: "notifications" },
        { label: "Profile", labelBn: "প্রোফাইল", href: "/buyer/profile", icon: "person" },
        { label: "Change Password", labelBn: "পাসওয়ার্ড পরিবর্তন", href: "/change-pin", icon: "lock_reset" },
      ],
    },
  ];
}

export function getSellerNav(): NavGroup[] {
  return [
    {
      title: "Menu",
      titleBn: "মেনু",
      items: [
        { label: "Overview", labelBn: "ওভারভিউ", href: "/seller", icon: "home" },
        { label: "Properties", labelBn: "সম্পত্তি", href: "/seller/properties", icon: "apartment" },
        { label: "Post Property", labelBn: "সম্পত্তি পোস্ট", href: "/seller/post", icon: "add_circle" },
        { label: "Notifications", labelBn: "বিজ্ঞপ্তি", href: "/seller/notifications", icon: "notifications" },
        { label: "Profile", labelBn: "প্রোফাইল", href: "/seller/profile", icon: "person" },
        { label: "Change Password", labelBn: "পাসওয়ার্ড পরিবর্তন", href: "/change-pin", icon: "lock_reset" },
      ],
    },
  ];
}

export function getAgentNav(): NavGroup[] {
  return [
    {
      title: "Menu",
      titleBn: "মেনু",
      items: [
        { label: "Overview", labelBn: "ওভারভিউ", href: "/agent", icon: "home" },
        { label: "Listings", labelBn: "তালিকা", href: "/agent/listings", icon: "format_list_bulleted" },
        { label: "Submit Property", labelBn: "সম্পত্তি জমা", href: "/agent/submit", icon: "add_circle" },
        { label: "Matches", labelBn: "ম্যাচ", href: "/agent/matches", icon: "track_changes" },
        { label: "Visits", labelBn: "ভিজিট", href: "/agent/visits", icon: "calendar_month" },
        { label: "Notifications", labelBn: "বিজ্ঞপ্তি", href: "/agent/notifications", icon: "notifications" },
        { label: "Profile", labelBn: "প্রোফাইল", href: "/agent/profile", icon: "person" },
        { label: "Change Password", labelBn: "পাসওয়ার্ড পরিবর্তন", href: "/change-pin", icon: "lock_reset" },
      ],
    },
  ];
}

export function getDeveloperNav(): NavGroup[] {
  return [
    {
      title: "Menu",
      titleBn: "মেনু",
      items: [
        { label: "Overview", labelBn: "ওভারভিউ", href: "/developer", icon: "home" },
        { label: "Profile", labelBn: "প্রোফাইল", href: "/developer/profile", icon: "person" },
        { label: "Requirements", labelBn: "চাহিদা", href: "/developer/requirements", icon: "assignment" },
        { label: "Matches", labelBn: "ম্যাচ", href: "/developer/matches", icon: "track_changes" },
        { label: "Progress", labelBn: "অগ্রগতি", href: "/developer/progress", icon: "trending_up" },
        { label: "Change Password", labelBn: "পাসওয়ার্ড পরিবর্তন", href: "/change-pin", icon: "lock_reset" },
      ],
    },
  ];
}

export function getAdminNav(): NavGroup[] {
  return [
    {
      title: "Dashboard",
      titleBn: "ড্যাশবোর্ড",
      items: [
        { label: "Overview", labelBn: "ওভারভিউ", href: "/admin", icon: "home" },
        { label: "Change Password", labelBn: "পাসওয়ার্ড পরিবর্তন", href: "/change-pin", icon: "lock_reset" },
      ],
    },
    {
      title: "Users",
      titleBn: "ব্যবহারকারী",
      items: [
        { label: "Approvals", labelBn: "অনুমোদন", href: "/admin/approvals", icon: "how_to_reg" },
        { label: "Users", labelBn: "ব্যবহারকারী", href: "/admin/users", icon: "group" },
        { label: "Agents", labelBn: "এজেন্ট", href: "/admin/agents", icon: "badge" },
      ],
    },
    {
      title: "Properties",
      titleBn: "সম্পত্তি",
      items: [
        { label: "Properties", labelBn: "সম্পত্তি", href: "/admin/properties", icon: "apartment" },
        { label: "Categories", labelBn: "ক্যাটাগরি", href: "/admin/categories", icon: "category" },
        { label: "Thana & Area", labelBn: "থানা ও এলাকা", href: "/admin/locations", icon: "location_on" },
        { label: "Media", labelBn: "মিডিয়া", href: "/admin/media", icon: "image" },
      ],
    },
    {
      title: "Requirements",
      titleBn: "চাহিদা",
      items: [
        { label: "Buyer Requirements", labelBn: "ক্রেতার চাহিদা", href: "/admin/requirements/buyer", icon: "person_search" },
        { label: "Developer Requirements", labelBn: "ডেভেলপারের চাহিদা", href: "/admin/requirements/developer", icon: "description" },
      ],
    },
    {
      title: "Matching",
      titleBn: "ম্যাচিং",
      items: [
        { label: "Matching", labelBn: "ম্যাচিং", href: "/admin/matching", icon: "hub" },
        { label: "Manual Match", labelBn: "ম্যানুয়াল ম্যাচ", href: "/admin/matching/manual", icon: "link" },
        { label: "Settings", labelBn: "সেটিংস", href: "/admin/matching/settings", icon: "tune" },
      ],
    },
    {
      title: "Transactions",
      titleBn: "লেনদেন",
      items: [
        { label: "Visits", labelBn: "ভিজিট", href: "/admin/visits", icon: "calendar_month" },
        { label: "Offers", labelBn: "অফার", href: "/admin/offers", icon: "sell" },
        { label: "Deals", labelBn: "চুক্তি", href: "/admin/deals", icon: "handshake" },
      ],
    },
    {
      title: "Communication",
      titleBn: "যোগাযোগ",
      items: [
        { label: "SMS Gateway", labelBn: "SMS গেটওয়ে", href: "/admin/sms/gateway", icon: "cell_tower" },
        { label: "SMS Settings", labelBn: "SMS সেটিংস", href: "/admin/sms/settings", icon: "sms" },
        { label: "SMS Logs", labelBn: "SMS লগ", href: "/admin/sms/logs", icon: "send_time_extension" },
        { label: "Notifications", labelBn: "বিজ্ঞপ্তি", href: "/admin/notifications", icon: "notifications" },
      ],
    },
    {
      title: "System",
      titleBn: "সিস্টেম",
      items: [
        { label: "Reports", labelBn: "রিপোর্ট", href: "/admin/reports", icon: "analytics" },
        { label: "Audit Log", labelBn: "অডিট লগ", href: "/admin/audit", icon: "policy" },
        { label: "Roles", labelBn: "ভূমিকা", href: "/admin/roles", icon: "admin_panel_settings" },
        { label: "Settings", labelBn: "সেটিংস", href: "/admin/settings", icon: "settings" },
        { label: "System Monitor", labelBn: "সিস্টেম মনিটর", href: "/admin/system", icon: "vital_signs" },
        { label: "Content Editor", labelBn: "সাইট কনটেন্ট এডিটর", href: "/admin/content", icon: "edit_note" },
        { label: "Trash", labelBn: "ট্র্যাশ", href: "/admin/trash", icon: "delete" },
      ],
    },
  ];
}

export function getPublicNav(): NavItem[] {
  return [
    {
      label: "Plot",
      labelBn: "প্লট",
      href: "/properties?category=plot",
      icon: "landscape",
      children: [
        { label: "Commercial Plot", labelBn: "বাণিজ্যিক প্লট", href: "/properties?category=commercial-plot", icon: "storefront" },
        { label: "Residential Plot", labelBn: "আবাসিক প্লট", href: "/properties?category=residential-plot", icon: "home" },
      ],
    },
    {
      label: "Building",
      labelBn: "বিল্ডিং",
      href: "/properties?category=building",
      icon: "domain",
      children: [
        { label: "Commercial", labelBn: "বাণিজ্যিক", href: "/properties?category=commercial-building", icon: "corporate_fare" },
        { label: "Residential", labelBn: "আবাসিক", href: "/properties?category=residential-building", icon: "location_city" },
        { label: "Commercial & Residential", labelBn: "বাণিজ্যিক ও আবাসিক", href: "/properties?category=commercial-residential-building", icon: "domain_add" },
      ],
    },
    {
      label: "Development Project",
      labelBn: "ডেভেলপমেন্ট প্রোজেক্ট",
      href: "/properties?category=development-project",
      icon: "handshake",
      children: [],
    },
    { label: "About Us", labelBn: "আমাদের সম্পর্কে", href: "/about", icon: "info" },
    { label: "Contact Us", labelBn: "যোগাযোগ", href: "/contact", icon: "call" },
  ];
}

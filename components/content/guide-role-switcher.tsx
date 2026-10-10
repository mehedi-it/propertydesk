import { LocalizedLink as Link, Icon } from "@/components/ui";

interface GuideRoleSwitcherProps {
  currentRole: "buyer" | "seller" | "developer";
  lang: "bn" | "en";
}

export function GuideRoleSwitcher({ currentRole, lang }: GuideRoleSwitcherProps) {
  const roles = [
    {
      id: "buyer",
      href: "/buyer-guide",
      icon: "person",
      titleBn: "ক্রেতা (Buyer)",
      titleEn: "Buyer",
      descBn: "নির্ভেজাল ও ভেরিফাইড প্রপার্টি শর্টলিস্ট, ভিজিট ও বুকিং",
      descEn: "Shortlist dispute-free verified properties, site visits & secure booking",
    },
    {
      id: "seller",
      href: "/seller-guide",
      icon: "real_estate_agent",
      titleBn: "বিক্রেতা (Seller)",
      titleEn: "Seller",
      descBn: "প্রপার্টি বা জমির বিবরণ জমা, ভেরিফিকেশন ও গোপনীয়তা সুরক্ষা",
      descEn: "Submit property or land details, document verification & privacy protection",
    },
    {
      id: "developer",
      href: "/developer-guide",
      icon: "domain",
      titleBn: "ডেভেলপার (Developer)",
      titleEn: "Developer",
      descBn: "জয়েন্ট ভেঞ্চার প্রজেক্ট সোর্সিং ও কর্পোরেট চাহিদা",
      descEn: "Joint venture project sourcing, land acquisition & corporate requirements",
    },
  ];

  return (
    <div className="w-full mb-space-xl">
      <div className="text-xs font-bold uppercase tracking-wider text-secondary mb-3">
        {lang === "en" ? "Select Role-Based Guidelines" : "ভূমিকা অনুযায়ী নির্দেশিকা নির্বাচন করুন"}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {roles.map((role) => {
          const isActive = role.id === currentRole;
          return (
            <Link
              key={role.id}
              href={role.href}
              className={`p-4 rounded-xl border transition-all flex flex-col gap-2 ${
                isActive
                  ? "bg-primary/5 border-primary shadow-sm"
                  : "bg-surface-container-lowest border-surface-container hover:border-outline-variant hover:bg-surface-container-low"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                    isActive
                      ? "bg-primary text-on-primary font-bold shadow-xs"
                      : "bg-surface-container text-secondary"
                  }`}
                >
                  <Icon name={role.icon} className="text-[20px]" />
                </span>
                <span className={`font-bold text-sm ${isActive ? "text-primary" : "text-on-surface"}`}>
                  {lang === "en" ? role.titleEn : role.titleBn}
                </span>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                {lang === "en" ? role.descEn : role.descBn}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}


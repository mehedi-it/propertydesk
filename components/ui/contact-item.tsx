import React from "react";
import { Icon } from "@/components/ui/icon";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export type ContactItemType =
  | "phone"
  | "whatsapp"
  | "email"
  | "address"
  | "hours"
  | "website"
  | "custom";

export interface ContactItemProps extends React.HTMLAttributes<HTMLElement> {
  type: ContactItemType;
  value: string;
  label?: React.ReactNode;
  icon?: string;
  href?: string;
  isExternal?: boolean;
  iconClassName?: string;
  textClassName?: string;
  children?: React.ReactNode;
}

const DEFAULT_ICONS: Record<ContactItemType, string> = {
  phone: "call",
  whatsapp: "chat",
  email: "mail",
  address: "location_on",
  hours: "schedule",
  website: "language",
  custom: "info",
};

export function ContactItem({
  type,
  value,
  label,
  icon,
  href,
  isExternal,
  className = "",
  iconClassName = "text-[16px] shrink-0",
  textClassName = "",
  children,
  ...props
}: ContactItemProps) {
  if (!value && !children) return null;

  const iconName = icon || DEFAULT_ICONS[type] || "info";

  // Compute default href if not provided
  let computedHref = href;
  let external = isExternal;

  if (computedHref === undefined) {
    if (type === "phone") {
      computedHref = `tel:${value.replace(/[\s-]/g, "")}`;
    } else if (type === "email") {
      computedHref = `mailto:${value.trim()}`;
    } else if (type === "whatsapp") {
      computedHref = buildWhatsAppLink(value) || `https://wa.me/${value.replace(/[^0-9]/g, "")}`;
      if (external === undefined) external = true;
    } else if (type === "website") {
      computedHref = value.startsWith("http") ? value : `https://${value}`;
      if (external === undefined) external = true;
    }
  }

  const content = (
    <>
      <Icon name={iconName} className={iconClassName} aria-hidden="true" />
      <span className={textClassName}>
        {children || (
          <>
            {label && <span className="font-semibold mr-1">{label}</span>}
            {value}
          </>
        )}
      </span>
    </>
  );

  const baseClasses = `inline-flex items-center gap-1.5 ${className}`;

  if (computedHref) {
    return (
      <a
        href={computedHref}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer nofollow" : undefined}
        className={`${baseClasses} hover:underline transition-colors`}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </a>
    );
  }

  return (
    <div className={baseClasses} {...props}>
      {content}
    </div>
  );
}

export default ContactItem;


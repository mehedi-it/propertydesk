import React from "react";
import { ICON_MAP, type IconName } from "@/lib/icons";

export { ICON_MAP, type IconName };

export interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  name: string;
  className?: string;
}

export function Icon({ name, className = "", ...props }: IconProps) {
  const mapped = ICON_MAP[name] || name;
  return (
    <span
      className={`material-symbols-outlined select-none inline-block leading-none ${className}`}
      aria-hidden="true"
      {...props}
    >
      {mapped}
    </span>
  );
}

export default Icon;

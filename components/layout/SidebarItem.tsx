"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { IconType } from "react-icons";

interface SidebarItemProps {
  href: string;
  label: string;
  icon: IconType;
  active?: boolean;
}

export default function SidebarItem({
  href,
  label,
  icon: Icon,
  active = false,
}: SidebarItemProps) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 px-5 py-3 text-sm font-medium transition-colors",
        active
          ? "bg-gray-800 text-white"
          : "text-gray-400 hover:bg-gray-800 hover:text-white"
      )}
    >
      <Icon size={18} />
      {label}
    </Link>
  );
}

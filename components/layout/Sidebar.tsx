"use client";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Thermometer, Database, Server } from "lucide-react";
import SidebarItem from "./SidebarItem";


export default function Sidebar() {
  const pathname = usePathname();

  const items = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/monitoring_units", label: "Unidades", icon: Server },
    { href: "/air_conditioners", label: "Ar-Condicionados", icon: Thermometer },
    { href: "/payloads", label: "Dados Monitorados", icon: Database },
  ];

  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col">
      <div className="p-6 text-xl font-semibold border-b border-gray-700">
        Monitoring App
      </div>

      <nav className="flex-1 mt-4">
        {items.map((item) => (
          <SidebarItem
            key={item.href}
            href={item.href}
            label={item.label}
            icon={item.icon}
            active={pathname === item.href}
          />
        ))}
      </nav>

      <footer className="p-4 text-sm border-t border-gray-700 text-gray-400">
        © {new Date().getFullYear()} Monitoring
      </footer>
    </aside>
  );
}

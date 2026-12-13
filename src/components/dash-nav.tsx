"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import {
  BarChart3, Building2, FileText, History, Inbox, KeyRound, LayoutDashboard, Mail, MapPinned, ScanLine, Settings, ShoppingCart, Star, Store, Tags, Ticket, TicketPercent, UserCog, Users, Wallet,
} from "lucide-react";

const Icons = { BarChart3, Building2, FileText, History, Inbox, KeyRound, LayoutDashboard, Mail, MapPinned, ScanLine, Settings, ShoppingCart, Star, Store, Tags, Ticket, TicketPercent, UserCog, Users, Wallet };

export interface NavItem {
  href: string;
  label: string;
  icon: keyof typeof Icons;
  badge?: number;
}

export function DashNav({ items, mobile }: { items: NavItem[]; mobile?: boolean }) {
  const path = usePathname();
  const isActive = (href: string) => path === href || (href.split("/").length > 2 && path.startsWith(href + "/"));
  if (mobile)
    return (
      <nav className="flex gap-1 overflow-x-auto px-3 pb-2">
        {items.map((it) => (
          <Link key={it.href} href={it.href} className={clsx("whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold", isActive(it.href) ? "bg-brand-600 text-white" : "bg-mist text-black/65")}>
            {it.label}
          </Link>
        ))}
      </nav>
    );
  return (
    <nav className="flex flex-col gap-0.5 px-3">
      {items.map((it) => {
        const Icon = Icons[it.icon];
        return (
          <Link
            key={it.href}
            href={it.href}
            className={clsx("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition", isActive(it.href) ? "bg-brand-50 text-brand-700" : "text-black/60 hover:bg-mist hover:text-ink")}
          >
            <Icon className="size-4" />
            <span className="flex-1">{it.label}</span>
            {!!it.badge && <span className="rounded-full bg-magenta-500 px-1.5 text-[10px] font-bold text-white">{it.badge}</span>}
          </Link>
        );
      })}
    </nav>
  );
}

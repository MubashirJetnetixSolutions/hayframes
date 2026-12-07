"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Boxes,
  ChevronLeft,
  ChevronRight,
  Home,
  Layers,
  LogOut,
  Menu,
  Moon,
  Package,
  Search,
  Settings,
  ShoppingBag,
  Sun,
  User,
  UserCog,
  Users,
  X,
} from "lucide-react";
import { Avatar } from "@/components/Avatar";
import { useHeyFrames } from "@/components/HeyFramesProvider";

export const SIDEBAR_ITEMS = [
  { name: "Dashboard", href: "/dashboard", icon: Home, dot: false },
  { name: "Orders", href: "/orders", icon: ShoppingBag, dot: true },
  { name: "Customers", href: "/customers", icon: Users, dot: false },
  { name: "Inventory", href: "/inventory", icon: Package, dot: false },
  { name: "Batches", href: "/batches", icon: Layers, dot: false },
  { name: "Users", href: "/users", icon: UserCog, dot: false },
  { name: "Settings", href: "/settings", icon: Settings, dot: false },
] as const;

const TOP_PILL_TABS = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Orders", href: "/orders" },
  { name: "Batches", href: "/batches" },
  { name: "Inventory", href: "/inventory" },
];

export function HeyFramesLogo() {
  return (
    <div className="flex h-12 shrink-0 items-center justify-center rounded-[18px] bg-white/95 px-3.5 shadow-[0_8px_22px_rgba(12,12,18,0.06)] ring-1 ring-black/[0.04] dark:bg-white">
      <Image
        src="/logo.png"
        alt="Heyframes"
        width={132}
        height={36}
        priority
        className="h-7 w-auto object-contain"
      />
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, setTheme, orders, batches, inventory, customers, settings } = useHeyFrames();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [loggedOut, setLoggedOut] = useState(false);

  const isRouteActive = (href: string) => {
    if (href === "/dashboard" && pathname === "/") return true;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const lowStockItems = inventory.filter((item) => item.stock <= item.reorderPoint);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const searchResults = normalizedQuery
    ? [
      ...orders
        .filter(
          (o) =>
            o.id.toLowerCase().includes(normalizedQuery) ||
            o.customer.toLowerCase().includes(normalizedQuery) ||
            o.frameStyle.toLowerCase().includes(normalizedQuery)
        )
        .map((o) => ({ type: "Order", title: `${o.id} · ${o.customer}`, sub: o.frameStyle, href: "/orders" })),
      ...batches
        .filter((b) => b.title.toLowerCase().includes(normalizedQuery) || b.id.toLowerCase().includes(normalizedQuery))
        .map((b) => ({ type: "Batch", title: `${b.id} · ${b.title}`, sub: b.subtitle, href: "/batches" })),
      ...customers
        .filter(
          (c) =>
            c.name.toLowerCase().includes(normalizedQuery) || c.company.toLowerCase().includes(normalizedQuery)
        )
        .map((c) => ({ type: "Customer", title: c.name, sub: c.company, href: "/customers" })),
      ...inventory
        .filter((i) => i.name.toLowerCase().includes(normalizedQuery) || i.sku.toLowerCase().includes(normalizedQuery))
        .map((i) => ({ type: "Inventory", title: i.name, sub: `${i.stock} ${i.unit} in stock`, href: "/inventory" })),
    ].slice(0, 6)
    : [];

  if (loggedOut) {
    return (
      <div className="hf-canvas flex min-h-screen w-full items-center justify-center p-4">
        <div className="hf-card w-full max-w-sm rounded-[28px] p-7 text-center shadow-2xl">
          <div className="mb-4 flex justify-center">
            <HeyFramesLogo />
          </div>
          <h1 className="text-xl font-semibold text-[#141417] dark:text-white">
            Signed out of Hey Frames
          </h1>
          <p className="mt-1.5 text-xs text-[#8b8b95]">
            Your studio session has ended safely. Sign back in to continue managing orders and batches.
          </p>
          <button
            type="button"
            onClick={() => setLoggedOut(false)}
            className="hf-pill-active mt-6 w-full rounded-full py-3 text-sm font-medium transition"
          >
            Sign In to Studio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="hf-canvas min-h-screen w-full transition-colors duration-300">
      <div className=" flex min-h-screen  flex-col px-4 pb-8 pt-5 sm:px-6 lg:px-8">
        {/* Top Floating Header */}
        <header className="relative z-30 mb-6 flex items-center justify-between gap-4">
          {/* Left: Brand Logo + Name */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/85 text-[#141417] shadow-sm backdrop-blur-md lg:hidden dark:bg-white/10 dark:text-white"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link href="/dashboard" className="group flex items-center gap-3">
              <HeyFramesLogo />
            </Link>
          </div>

          {/* Center: Floating Segmented Pill Nav (Matches Screenshot) */}
          <nav
            aria-label="Primary quick navigation"
            className="hidden items-center gap-1 rounded-full bg-white/88 p-1.5 shadow-[0_8px_28px_rgba(17,17,24,0.04)] ring-1 ring-white/80 backdrop-blur-xl md:flex dark:bg-[#18181f]/90 dark:ring-white/10"
          >
            {TOP_PILL_TABS.map((tab) => {
              const active = isRouteActive(tab.href);
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className={`rounded-full px-6 py-2.5 text-[14px] font-medium transition-all duration-200 ${active
                      ? "hf-pill-active"
                      : "text-[#2c2c34] hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.06]"
                    }`}
                >
                  {tab.name}
                </Link>
              );
            })}
          </nav>

          {/* Right: Theme Switcher + Search + Notifications + Profile Pill */}
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1 rounded-full bg-white/88 p-1.5 shadow-[0_8px_28px_rgba(17,17,24,0.04)] ring-1 ring-white/80 backdrop-blur-xl dark:bg-[#18181f]/90 dark:ring-white/10">
              <button
                type="button"
                onClick={() => setTheme("light")}
                aria-label="Light mode"
                title="Light mode"
                className={`flex h-10 w-10 items-center justify-center rounded-full transition-all ${
                  theme === "light"
                    ? "hf-pill-active"
                    : "text-[#52525b] hover:bg-black/[0.05] dark:text-zinc-400 dark:hover:bg-white/[0.06]"
                }`}
              >
                <Sun className="h-[18px] w-[18px]" strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={() => setTheme("dark")}
                aria-label="Dark mode"
                title="Dark mode"
                className={`flex h-10 w-10 items-center justify-center rounded-full transition-all ${
                  theme === "dark"
                    ? "hf-pill-active"
                    : "text-[#52525b] hover:bg-black/[0.05] dark:text-zinc-400 dark:hover:bg-white/[0.06]"
                }`}
              >
                <Moon className="h-[18px] w-[18px]" strokeWidth={1.9} />
              </button>
            </div>

            <div className="relative flex items-center gap-1.5 rounded-full bg-white/88 p-1.5 shadow-[0_8px_28px_rgba(17,17,24,0.04)] ring-1 ring-white/80 backdrop-blur-xl dark:bg-[#18181f]/90 dark:ring-white/10">
            <button
              type="button"
              onClick={() => {
                setSearchOpen(true);
                setNotifOpen(false);
                setProfileOpen(false);
              }}
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#1c1c21] transition hover:bg-black/[0.05] dark:text-zinc-200 dark:hover:bg-white/[0.08]"
              aria-label="Search workspace"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.9} />
            </button>

            <button
              type="button"
              onClick={() => {
                setNotifOpen((prev) => !prev);
                setProfileOpen(false);
              }}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#1c1c21] transition hover:bg-black/[0.05] dark:text-zinc-200 dark:hover:bg-white/[0.08]"
              aria-label="Notifications"
            >
              <Bell className="h-[18px] w-[18px]" strokeWidth={1.9} />
              <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-[#DE4342] ring-2 ring-white dark:ring-[#18181f]" />
            </button>

            <button
              type="button"
              onClick={() => {
                setProfileOpen((prev) => !prev);
                setNotifOpen(false);
              }}
              aria-label="Profile menu"
              aria-expanded={profileOpen}
              className="flex items-center rounded-full pl-0.5 pr-0.5 transition hover:opacity-90"
              title="Account menu"
            >
              <Avatar id="ethan" size={38} />
            </button>

            {/* Profile Dropdown */}
            {profileOpen && (
              <div className="hf-card absolute right-0 top-14 z-50 w-60 rounded-[24px] p-3 shadow-2xl">
                <div className="flex items-center gap-3 border-b border-black/[0.06] px-2 pb-3 pt-1 dark:border-white/10">
                  <Avatar id="ethan" size={38} />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#141417] dark:text-white">
                      {settings.ownerName} Vance
                    </p>
                    <p className="truncate text-[11px] text-[#8b8b95]">ethan@heyframes.co</p>
                  </div>
                </div>

                <div className="mt-2 space-y-1">
                  <Link
                    href="/settings"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 rounded-2xl px-3 py-2.5 text-xs font-medium text-[#2c2c34] transition hover:bg-black/[0.04] dark:text-zinc-200 dark:hover:bg-white/[0.06]"
                  >
                    <User className="h-4 w-4 text-[#8b8b95]" />
                    Profile &amp; Settings
                  </Link>

                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      setLoggedOut(true);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-2xl px-3 py-2.5 text-left text-xs font-semibold text-[#DE4342] transition hover:bg-[#FFE6EE]/70 dark:hover:bg-pink-500/15"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              </div>
            )}

            {/* Notifications Popover */}
            {notifOpen && (
              <div className="hf-card absolute right-0 top-14 z-50 w-80 rounded-[24px] p-4 shadow-2xl">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#141417] dark:text-white">Notifications</span>
                  <span className="rounded-full bg-[#FFE6EE] px-2.5 py-0.5 text-[11px] font-medium text-[#b53d68] dark:bg-pink-500/20 dark:text-pink-200">
                    {lowStockItems.length + 1} new
                  </span>
                </div>
                <div className="space-y-2.5">
                  <Link
                    href="/batches"
                    onClick={() => setNotifOpen(false)}
                    className="block rounded-2xl bg-[#F6F6F9] p-3 transition hover:bg-[#EFEFF5] dark:bg-white/[0.05] dark:hover:bg-white/[0.09]"
                  >
                    <p className="text-xs font-semibold text-[#141417] dark:text-white">
                      Batch B-204 entered Quality Check
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#8b8b95]">192 / 240 Oak Gallery frames ready</p>
                  </Link>
                  {lowStockItems.map((item) => (
                    <Link
                      key={item.id}
                      href="/inventory"
                      onClick={() => setNotifOpen(false)}
                      className="block rounded-2xl bg-[#FFF2F6] p-3 transition hover:bg-[#FFE6EE] dark:bg-pink-500/10 dark:hover:bg-pink-500/20"
                    >
                      <p className="text-xs font-semibold text-[#141417] dark:text-white">
                        Low Stock: {item.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#8b8b95]">
                        {item.stock} {item.unit} remaining (reorder at {item.reorderPoint})
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            </div>
          </div>
        </header>

        {/* Body Shell: Left Sidebar + Main Workspace */}
        <div className="flex flex-1 items-start gap-6">
          {/* Desktop Floating Sidebar Dock */}
          <aside className="sticky top-6 hidden shrink-0 flex-col justify-between gap-6 lg:flex">
            <div
              className={`hf-card relative flex flex-col gap-1.5 rounded-[28px] p-2.5 transition-all duration-300 ${collapsed ? "w-[74px]" : "w-[208px]"
                }`}
            >
              {/* Collapse Toggle Button */}
              <button
                type="button"
                onClick={() => setCollapsed((c) => !c)}
                className="absolute -right-3 top-6 flex h-6 w-6 items-center justify-center rounded-full border border-black/5 bg-white text-[#52525b] shadow-sm transition hover:scale-105 dark:border-white/10 dark:bg-[#22222b] dark:text-zinc-300"
                title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                {collapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
              </button>

              <nav aria-label="Sidebar Navigation" className="flex flex-col gap-1.5">
                {SIDEBAR_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = isRouteActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      title={item.name}
                      className={`group relative flex items-center gap-3 rounded-[18px] px-3.5 py-3 text-[14px] font-medium transition-all duration-200 ${active
                          ? "hf-pill-active"
                          : "text-[#32323a] hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.06]"
                        } ${collapsed ? "justify-center px-0" : ""}`}
                    >
                      <span className="relative flex shrink-0 items-center justify-center">
                        <Icon className="h-[19px] w-[19px]" strokeWidth={1.9} />
                        {item.dot && !active && (
                          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#DE4342] ring-2 ring-white dark:ring-[#18181f]" />
                        )}
                      </span>
                      {!collapsed && <span className="truncate">{item.name}</span>}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Main Page Content */}
          <main className="min-w-0 flex-1">{children}</main>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/35 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="hf-card relative z-10 m-3 flex w-72 flex-col justify-between rounded-[28px] p-5">
            <div>
              <div className="mb-6 flex items-center justify-between gap-2">
                <Link href="/dashboard" onClick={() => setMobileOpen(false)}>
                  <HeyFramesLogo />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-black/5 text-[#141417] dark:bg-white/10 dark:text-white"
                  aria-label="Close menu"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <nav className="flex flex-col gap-1.5">
                {SIDEBAR_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = isRouteActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-3 rounded-[18px] px-4 py-3 text-sm font-medium transition ${active
                          ? "hf-pill-active"
                          : "text-[#32323a] hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.06]"
                        }`}
                    >
                      <Icon className="h-[19px] w-[19px]" />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-[#F4F4F7] p-2 dark:bg-white/[0.06]">
              <button
                type="button"
                onClick={() => setTheme("light")}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2 text-xs font-medium transition ${theme === "light" ? "hf-pill-active" : "text-[#63636e] dark:text-zinc-300"
                  }`}
              >
                <Sun className="h-4 w-4" /> Light
              </button>
              <button
                type="button"
                onClick={() => setTheme("dark")}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2 text-xs font-medium transition ${theme === "dark" ? "hf-pill-active" : "text-[#63636e] dark:text-zinc-300"
                  }`}
              >
                <Moon className="h-4 w-4" /> Dark
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/30 p-4 pt-20 backdrop-blur-sm"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="hf-card w-full max-w-lg rounded-[28px] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 rounded-2xl bg-[#F4F4F7] px-4 py-3 dark:bg-white/[0.06]">
              <Search className="h-4 w-4 text-[#8b8b95]" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search orders, batches, customers, or SKU..."
                className="w-full bg-transparent text-sm text-[#141417] placeholder:text-[#8b8b95] focus:outline-none dark:text-white"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-full p-1 text-[#8b8b95] hover:bg-black/5 dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-1.5">
              {normalizedQuery === "" ? (
                <div className="flex items-center gap-2 px-2 py-4 text-xs text-[#8b8b95]">
                  <Boxes className="h-4 w-4" />
                  Try searching &ldquo;Oak&rdquo;, &ldquo;#HF-4829&rdquo;, &ldquo;Sophia&rdquo;, or &ldquo;B-204&rdquo;.
                </div>
              ) : searchResults.length === 0 ? (
                <p className="px-2 py-4 text-xs text-[#8b8b95]">No matching records found.</p>
              ) : (
                searchResults.map((res, idx) => (
                  <Link
                    key={`${res.title}-${idx}`}
                    href={res.href}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between rounded-2xl px-3.5 py-2.5 transition hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#141417] dark:text-white">{res.title}</p>
                      <p className="text-xs text-[#8b8b95]">{res.sub}</p>
                    </div>
                    <span className="rounded-full bg-[#ECECFE] px-2.5 py-1 text-[11px] font-medium text-[#4e51b8] dark:bg-indigo-500/20 dark:text-indigo-200">
                      {res.type}
                    </span>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

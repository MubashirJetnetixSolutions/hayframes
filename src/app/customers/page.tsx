"use client";

import React, { useState } from "react";
import { Calendar, Frame, Mail, Phone, Plus, Search, X } from "lucide-react";
import { Avatar } from "@/components/Avatar";
import { useHeyFrames } from "@/components/HeyFramesProvider";
import { Customer } from "@/data/heyFramesData";

const TIERS: ("All" | Customer["tier"])[] = ["All", "VIP Gallery", "Studio Partner", "Retail"];

export default function CustomersPage() {
  const { customers, setCustomers, settings } = useHeyFrames();
  const [tierFilter, setTierFilter] = useState<"All" | Customer["tier"]>("All");
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [style, setStyle] = useState("H101");
  const [company, setCompany] = useState("");
  const [tier, setTier] = useState<Customer["tier"]>("Studio Partner");

  const currencySymbol = settings.currency === "EUR" ? "€" : settings.currency === "GBP" ? "£" : "$";

  const filtered = customers.filter((c) => {
    const matchTier = tierFilter === "All" || c.tier === tierFilter;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      c.id.toLowerCase().includes(q) ||
      c.name.toLowerCase().includes(q) ||
      c.style.toLowerCase().includes(q) ||
      c.contactNumber.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q);
    return matchTier && matchQuery;
  });

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const newCustomer: Customer = {
      id: `CUS-0${customers.length + 1}`,
      name: name.trim(),
      email: email.trim() || "studio@heyframes.co",
      contactNumber: contactNumber.trim() || "+1 (555) 010-2400",
      style: style.trim() || "H101",
      company: company.trim() || "Independent Collector",
      location: "New York, NY",
      totalOrders: 1,
      totalFrames: 12,
      lifetimeValue: 1680,
      tier,
      lastOrderDate: "Today",
      registrationDate: "Today",
      avatarId: "ethan",
    };
    setCustomers((prev) => [newCustomer, ...prev]);
    setName("");
    setEmail("");
    setContactNumber("");
    setCompany("");
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[30px] font-medium tracking-[-0.03em] text-[#141417] sm:text-[34px] dark:text-white">
            Customers
          </h1>
          <p className="mt-0.5 text-[13.5px] text-[#8b8b95]">
            Art galleries, interior studios, and collectors ordering with Hey Frames
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="hf-pill-active inline-flex items-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-medium transition hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          Add Customer
        </button>
      </div>

      {/* Filter Bar */}
      <div className="hf-card flex flex-wrap items-center justify-between gap-3 rounded-[26px] p-4">
        <div className="flex flex-wrap items-center gap-1.5 rounded-full bg-[#F4F4F7] p-1 dark:bg-white/[0.06]">
          {TIERS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTierFilter(t)}
              className={`rounded-full px-4 py-1.5 text-[12.5px] font-medium transition ${
                tierFilter === t
                  ? "hf-pill-active"
                  : "text-[#4a4a55] hover:text-[#141417] dark:text-zinc-300 dark:hover:text-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 rounded-full bg-[#F4F4F7] px-4 py-2 dark:bg-white/[0.06]">
          <Search className="h-4 w-4 text-[#8b8b95]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ID, name, style or email..."
            className="w-56 bg-transparent text-[13px] text-[#141417] placeholder:text-[#8b8b95] focus:outline-none dark:text-white"
          />
        </div>
      </div>

      {/* Customer Bento Grid (Same Card UI + Image Data Fields) */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((customer, index) => {
          const isPink = index % 2 === 0;
          return (
            <div
              key={customer.id}
              className="hf-card flex flex-col justify-between rounded-[28px] p-6 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <Avatar id={customer.avatarId} size={48} />
                    <div>
                      <span className="font-mono text-[11px] font-semibold text-[#DE4342]">
                        {customer.id}
                      </span>
                      <h2 className="text-[17px] font-medium text-[#141417] dark:text-white">
                        {customer.name}
                      </h2>
                      <p className="text-xs font-medium text-[#8b8b95]">{customer.company}</p>
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                      isPink
                        ? "bg-[#FFE6EF] text-[#a53864] dark:bg-pink-500/20 dark:text-pink-200"
                        : "bg-[#E9EBFF] text-[#4348b0] dark:bg-indigo-500/20 dark:text-indigo-200"
                    }`}
                  >
                    {customer.tier}
                  </span>
                </div>

                <div className="mt-5 space-y-2 text-xs text-[#63636e] dark:text-zinc-300">
                  <p className="flex items-center gap-2">
                    <Frame className="h-3.5 w-3.5 text-[#8b8b95]" />
                    <span>
                      Style: <strong className="font-medium text-[#141417] dark:text-white">{customer.style}</strong>
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-[#8b8b95]" />
                    {customer.contactNumber}
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 text-[#8b8b95]" />
                    {customer.email}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="grid grid-cols-2 gap-2 rounded-[20px] bg-[#F5F5F8] p-3.5 dark:bg-white/[0.05]">
                  <div>
                    <p className="flex items-center gap-1 text-[11px] text-[#8b8b95]">
                      <Calendar className="h-3 w-3" />
                      Last Date Order
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#141417] dark:text-white">
                      {customer.lastOrderDate}
                    </p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1 text-[11px] text-[#8b8b95]">
                      <Calendar className="h-3 w-3" />
                      Registration Date
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#141417] dark:text-white">
                      {customer.registrationDate}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs font-medium text-[#8b8b95]">
                    {customer.totalOrders} orders · {currencySymbol}
                    {(customer.lifetimeValue / 1000).toFixed(1)}k LTV
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedCustomer(customer)}
                    className="hf-pill-active rounded-full px-4 py-1.5 text-xs font-medium"
                  >
                    View
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Customer Action / Detail Modal */}
      {selectedCustomer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCustomer(null)}
        >
          <div
            className="hf-card w-full max-w-md rounded-[28px] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar id={selectedCustomer.avatarId} size={44} />
                <div>
                  <span className="font-mono text-xs font-semibold text-[#DE4342]">
                    {selectedCustomer.id}
                  </span>
                  <h2 className="text-lg font-semibold text-[#141417] dark:text-white">
                    {selectedCustomer.name}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCustomer(null)}
                className="rounded-full p-1.5 text-[#8b8b95] hover:bg-black/5 dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-[20px] bg-[#F5F5F8] p-4 text-xs dark:bg-white/[0.05]">
              <div>
                <p className="text-[#8b8b95]">Customer ID</p>
                <p className="mt-0.5 font-mono font-semibold text-[#141417] dark:text-white">
                  {selectedCustomer.id}
                </p>
              </div>
              <div>
                <p className="text-[#8b8b95]">Preferred Style</p>
                <p className="mt-0.5 font-semibold text-[#141417] dark:text-white">
                  {selectedCustomer.style}
                </p>
              </div>
              <div>
                <p className="text-[#8b8b95]">Contact Number</p>
                <p className="mt-0.5 font-semibold text-[#141417] dark:text-white">
                  {selectedCustomer.contactNumber}
                </p>
              </div>
              <div>
                <p className="text-[#8b8b95]">Email Address</p>
                <p className="mt-0.5 truncate font-semibold text-[#141417] dark:text-white">
                  {selectedCustomer.email}
                </p>
              </div>
              <div>
                <p className="text-[#8b8b95]">Last Date Order</p>
                <p className="mt-0.5 font-semibold text-[#141417] dark:text-white">
                  {selectedCustomer.lastOrderDate}
                </p>
              </div>
              <div>
                <p className="text-[#8b8b95]">Registration Date</p>
                <p className="mt-0.5 font-semibold text-[#141417] dark:text-white">
                  {selectedCustomer.registrationDate}
                </p>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedCustomer(null)}
                className="hf-pill-active rounded-full px-5 py-2 text-xs font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Customer Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-sm">
          <div className="hf-card w-full max-w-md rounded-[28px] p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#141417] dark:text-white">Add Customer</h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full p-1.5 text-[#8b8b95] hover:bg-black/5 dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddCustomer} className="space-y-4">
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Customer Name"
                className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-2.5 text-sm text-[#141417] focus:outline-none dark:bg-white/[0.07] dark:text-white"
              />
              <input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Gallery / Studio Name"
                className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-2.5 text-sm text-[#141417] focus:outline-none dark:bg-white/[0.07] dark:text-white"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  placeholder="Contact Number"
                  className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-2.5 text-sm text-[#141417] focus:outline-none dark:bg-white/[0.07] dark:text-white"
                />
                <input
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  placeholder="Style (e.g. H101)"
                  className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-2.5 text-sm text-[#141417] focus:outline-none dark:bg-white/[0.07] dark:text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-2.5 text-sm text-[#141417] focus:outline-none dark:bg-white/[0.07] dark:text-white"
                />
                <select
                  value={tier}
                  onChange={(e) => setTier(e.target.value as Customer["tier"])}
                  className="w-full rounded-2xl bg-[#F4F4F7] px-3 py-2.5 text-sm text-[#141417] focus:outline-none dark:bg-[#24242e] dark:text-white"
                >
                  <option value="VIP Gallery">VIP Gallery</option>
                  <option value="Studio Partner">Studio Partner</option>
                  <option value="Retail">Retail</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full bg-[#F4F4F7] px-5 py-2.5 text-xs font-medium text-[#2c2c34] dark:bg-white/10 dark:text-zinc-200"
                >
                  Cancel
                </button>
                <button type="submit" className="hf-pill-active rounded-full px-5 py-2.5 text-xs font-medium">
                  Save Customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

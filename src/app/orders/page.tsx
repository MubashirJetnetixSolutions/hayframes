"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Plus, Search } from "lucide-react";
import { useHeyFrames } from "@/components/HeyFramesProvider";
import { AddToBatchModal, CreateNewOrderModal } from "@/components/DashboardModals";
import { OrderStage, OrderStatus } from "@/data/heyFramesData";

const STATUS_TABS: { key: "All Orders" | OrderStatus; badge: string }[] = [
  { key: "All Orders", badge: "+99" },
  { key: "Ongoing", badge: "+99" },
  { key: "Completed", badge: "+99" },
  { key: "Paused", badge: "+99" },
  { key: "Cancel", badge: "+99" },
];

const STATUS_BADGE: Record<OrderStatus, string> = {
  Ongoing: "bg-[#FFE3EE] text-[#a83662] dark:bg-pink-500/20 dark:text-pink-200",
  Completed: "bg-[#E6E8FF] text-[#3c40a8] dark:bg-indigo-500/20 dark:text-indigo-200",
  Paused: "bg-[#FFF1DC] text-[#9b6114] dark:bg-amber-500/20 dark:text-amber-200",
  Cancel: "bg-[#F1F1F5] text-[#52525e] dark:bg-white/10 dark:text-zinc-300",
};

const STAGE_BADGE: Record<OrderStage, string> = {
  Joining: "bg-[#DCFCE7] text-[#15803D] dark:bg-emerald-500/20 dark:text-emerald-200",
  Cutting: "bg-[#FEF3C7] text-[#B45309] dark:bg-amber-500/20 dark:text-amber-200",
  Picking: "bg-[#DCFCE7] text-[#15803D] dark:bg-emerald-500/20 dark:text-emerald-200",
  Completed: "bg-[#E6E8FF] text-[#3c40a8] dark:bg-indigo-500/20 dark:text-indigo-200",
};

const NEXT_STATUS: Record<OrderStatus, OrderStatus> = {
  Ongoing: "Completed",
  Completed: "Paused",
  Paused: "Cancel",
  Cancel: "Ongoing",
};

export default function OrdersPage() {
  const { orders, setOrders, settings } = useHeyFrames();
  const [statusFilter, setStatusFilter] = useState<"All Orders" | OrderStatus>("All Orders");
  const [query, setQuery] = useState("");
  const [selectedRows, setSelectedRows] = useState<Record<number, boolean>>({});
  const [batchModalOpen, setBatchModalOpen] = useState(false);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const currencySymbol = settings.currency === "EUR" ? "€" : settings.currency === "GBP" ? "£" : "$";

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const filtered = orders.filter((order) => {
    const matchesStatus = statusFilter === "All Orders" || order.status === statusFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      order.id.toLowerCase().includes(q) ||
      order.customer.toLowerCase().includes(q) ||
      order.frameStyle.toLowerCase().includes(q) ||
      order.dimensions.toLowerCase().includes(q) ||
      order.batchId.toLowerCase().includes(q) ||
      order.tag.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const allChecked =
    filtered.length > 0 && filtered.every((_, idx) => Boolean(selectedRows[idx]));

  const toggleAll = () => {
    if (allChecked) {
      setSelectedRows({});
    } else {
      const next: Record<number, boolean> = {};
      filtered.forEach((_, idx) => {
        next[idx] = true;
      });
      setSelectedRows(next);
    }
  };

  const handleCycleStatus = (indexInOrders: number) => {
    setOrders((prev) =>
      prev.map((o, idx) =>
        idx === indexInOrders ? { ...o, status: NEXT_STATUS[o.status] } : o
      )
    );
  };

  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0);
  const totalFrames = orders.reduce((acc, o) => acc + o.quantity, 0);
  const ongoingCount = orders.filter((o) => o.status === "Ongoing").length;

  return (
    <div className="space-y-6">
      {/* Page Title & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[30px] font-medium tracking-[-0.03em] text-[#141417] sm:text-[34px] dark:text-white">
            Orders
          </h1>
          <p className="mt-0.5 text-[13.5px] text-[#8b8b95]">
            Track custom frame orders, stages, batches, and priority tags
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {toast && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6E8FF] px-4 py-2 text-xs font-medium text-[#3c40a8] dark:bg-indigo-500/20 dark:text-indigo-200">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {toast}
            </span>
          )}
          <button
            type="button"
            onClick={() => setBatchModalOpen(true)}
            className="hf-pill-active inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-medium transition"
          >
            <Plus className="h-4 w-4" />
            Add to Batch
          </button>
          <button
            type="button"
            onClick={() => setOrderModalOpen(true)}
            className="hf-pill-active inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-medium transition"
          >
            <Plus className="h-4 w-4" />
            Create Order
          </button>
        </div>
      </div>

      {/* Summary Bento Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-[26px] bg-gradient-to-br from-[#FFEDF3] via-[#FFE1EC] to-[#FFD2E3] p-5 dark:from-[#331c26] dark:to-[#24121b]">
          <p className="text-xs font-medium text-[#6c525d] dark:text-pink-200/80">Total Order Value</p>
          <p className="mt-2 text-[32px] font-normal tracking-tight text-[#141417] tabular-nums dark:text-white">
            {currencySymbol}
            {totalRevenue.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-[#6c525d] dark:text-pink-200/70">+24% vs last month</p>
        </div>

        <div className="rounded-[26px] bg-gradient-to-br from-[#EEF0FF] via-[#E3E6FF] to-[#D5DAFF] p-5 dark:from-[#1f2138] dark:to-[#16182a]">
          <p className="text-xs font-medium text-[#52567a] dark:text-indigo-200/80">Total Quantity</p>
          <p className="mt-2 text-[32px] font-normal tracking-tight text-[#141417] tabular-nums dark:text-white">
            {totalFrames}
          </p>
          <p className="mt-1 text-xs text-[#52567a] dark:text-indigo-200/70">
            Across {orders.length} order lines
          </p>
        </div>

        <div className="hf-card rounded-[26px] p-5">
          <p className="text-xs font-medium text-[#8b8b95]">Ongoing Orders</p>
          <p className="mt-2 text-[32px] font-normal tracking-tight text-[#141417] tabular-nums dark:text-white">
            {ongoingCount}
          </p>
          <p className="mt-1 text-xs text-[#8b8b95]">Click any status badge to cycle</p>
        </div>
      </div>

      {/* Filters + Table Card (Current UI Style) */}
      <section className="hf-card rounded-[28px] p-5 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5 rounded-full bg-[#F4F4F7] p-1 dark:bg-white/[0.06]">
            {STATUS_TABS.map((tab) => {
              const active = statusFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setStatusFilter(tab.key)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[12.5px] font-medium transition ${
                    active
                      ? "hf-pill-active"
                      : "text-[#4a4a55] hover:text-[#141417] dark:text-zinc-300 dark:hover:text-white"
                  }`}
                >
                  <span>{tab.key}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none ${
                      active
                        ? "bg-white/25 text-white"
                        : "bg-[#DE4342] text-white"
                    }`}
                  >
                    {tab.badge}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 rounded-full bg-[#F4F4F7] px-4 py-2 dark:bg-white/[0.06]">
            <Search className="h-4 w-4 text-[#8b8b95]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search (eg: Name, style size or number)"
              className="w-60 bg-transparent text-[13px] text-[#141417] placeholder:text-[#8b8b95] focus:outline-none dark:text-white"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px] text-left">
            <thead>
              <tr className="border-b border-black/[0.06] text-[12px] font-medium text-[#8b8b95] dark:border-white/10">
                <th className="pb-3.5 pr-3">
                  <input
                    type="checkbox"
                    checked={allChecked}
                    onChange={toggleAll}
                    aria-label="Select all orders"
                    className="h-4 w-4 rounded border-black/20 accent-[#DE4342]"
                  />
                </th>
                <th className="pb-3.5 pr-4">Order ID</th>
                <th className="pb-3.5 pr-4">Customer Name</th>
                <th className="pb-3.5 pr-4">Style</th>
                <th className="pb-3.5 pr-4">Status</th>
                <th className="pb-3.5 pr-4">Stage</th>
                <th className="pb-3.5 pr-4">Size</th>
                <th className="pb-3.5 pr-4">Quantity</th>
                <th className="pb-3.5 pr-4">Batch No.</th>
                <th className="pb-3.5 pr-4">Priority</th>
                <th className="pb-3.5 pr-4">Tags</th>
                <th className="pb-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.05] text-[13.5px] dark:divide-white/[0.06]">
              {filtered.map((order, idx) => {
                const originalIdx = orders.indexOf(order);
                return (
                  <tr
                    key={`${order.id}-${idx}`}
                    className="transition hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
                  >
                    <td className="py-4 pr-3">
                      <input
                        type="checkbox"
                        checked={Boolean(selectedRows[idx])}
                        onChange={() =>
                          setSelectedRows((prev) => ({ ...prev, [idx]: !prev[idx] }))
                        }
                        aria-label={`Select order ${order.id}`}
                        className="h-4 w-4 rounded border-black/20 accent-[#DE4342]"
                      />
                    </td>
                    <td className="py-4 pr-4 font-mono text-[12.5px] font-medium text-[#141417] dark:text-white">
                      {order.id}
                    </td>
                    <td className="py-4 pr-4">
                      <p className="font-medium text-[#141417] dark:text-white">{order.customer}</p>
                      <p className="text-xs text-[#8b8b95]">{order.company}</p>
                    </td>
                    <td className="py-4 pr-4 font-medium text-[#141417] dark:text-zinc-100">
                      {order.frameStyle}
                    </td>
                    <td className="py-4 pr-4">
                      <button
                        type="button"
                        onClick={() => handleCycleStatus(originalIdx)}
                        title="Click to cycle status"
                        className={`rounded-full px-3.5 py-1 text-xs font-medium transition hover:scale-[1.03] ${
                          STATUS_BADGE[order.status]
                        }`}
                      >
                        {order.status}
                      </button>
                    </td>
                    <td className="py-4 pr-4">
                      <span
                        className={`inline-flex rounded-full px-3.5 py-1 text-xs font-medium ${
                          STAGE_BADGE[order.stage]
                        }`}
                      >
                        {order.stage}
                      </span>
                    </td>
                    <td className="py-4 pr-4 text-xs font-medium text-[#52525b] dark:text-zinc-300">
                      {order.dimensions}
                    </td>
                    <td className="py-4 pr-4 font-medium tabular-nums text-[#141417] dark:text-white">
                      {order.quantity}
                    </td>
                    <td className="py-4 pr-4 font-mono text-xs font-medium text-[#2c2c34] dark:text-zinc-200">
                      {order.batchId}
                    </td>
                    <td className="py-4 pr-4">
                      <span className="rounded-full bg-[#E6E8FF] px-3 py-1 text-xs font-medium text-[#3c40a8] dark:bg-indigo-500/20 dark:text-indigo-200">
                        {order.priority}
                      </span>
                    </td>
                    <td className="py-4 pr-4">
                      <span className="rounded-full bg-[#F4F4F7] px-3 py-1 text-xs font-medium text-[#3b3b44] dark:bg-white/10 dark:text-zinc-200">
                        {order.tag}
                      </span>
                    </td>
                    <td className="py-4 text-right">
                      <Link
                        href={`/orders/${order.id}`}
                        className="hf-pill-active inline-flex items-center rounded-full px-4 py-1.5 text-xs font-medium"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <AddToBatchModal
        open={batchModalOpen}
        onClose={() => setBatchModalOpen(false)}
        onSuccess={showToast}
      />

      <CreateNewOrderModal
        open={orderModalOpen}
        onClose={() => setOrderModalOpen(false)}
        onSuccess={showToast}
      />
    </div>
  );
}

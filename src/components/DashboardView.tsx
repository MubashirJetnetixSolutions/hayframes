"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Frame,
  Maximize2,
  Plus,
  ShoppingBag,
} from "lucide-react";
import { PerformanceChartCard } from "@/components/PerformanceChartCard";
import { AddToBatchModal, CreateNewOrderModal } from "@/components/DashboardModals";
import { useHeyFrames } from "@/components/HeyFramesProvider";
import {
  DASHBOARD_BATCH_ROWS,
  DASHBOARD_STATS,
  TOP_SELLING_FRAMES,
} from "@/data/heyFramesData";

const STAT_ICONS = {
  frame: Frame,
  orders: ShoppingBag,
  completed: CheckCircle2,
  pending: Clock,
};

export function DashboardView() {
  const { settings } = useHeyFrames();
  const [progressPeriod, setProgressPeriod] = useState<"Current" | "Last Month">("Current");
  const [framesPeriod, setFramesPeriod] = useState<"Top 3" | "Last Week">("Top 3");
  const [remindedIds, setRemindedIds] = useState<Record<number, boolean>>({});
  const [batchModalOpen, setBatchModalOpen] = useState(false);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const orderProgress =
    progressPeriod === "Current"
      ? { completed: 1200, pending: 800, total: 2000, completedPct: 60, pendingPct: 40 }
      : { completed: 1050, pending: 650, total: 1700, completedPct: 62, pendingPct: 38 };

  const batchThemeClasses = {
    pink: "bg-gradient-to-br from-[#FFEDF3] via-[#FFE0EB] to-[#FFD0E1] dark:from-[#331c26] dark:via-[#2c1721] dark:to-[#24121b]",
    lavender:
      "bg-gradient-to-br from-[#EEF0FF] via-[#E2E5FF] to-[#D4D9FF] dark:from-[#1f2138] dark:via-[#1b1d32] dark:to-[#16182a]",
    rose: "bg-gradient-to-br from-[#FFEDF3] via-[#FFE2ED] to-[#FFD2E3] dark:from-[#331c27] dark:via-[#2c1722] dark:to-[#24121c]",
  };

  return (
    <div className="space-y-6">
      {/* Greeting + Top Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[30px] font-medium tracking-[-0.03em] text-[#141417] sm:text-[36px] dark:text-white">
          Good morning, {settings.ownerName}
        </h1>

        <div className="flex flex-wrap items-center gap-2.5">
          {toastMessage && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6E8FF] px-4 py-2 text-xs font-medium text-[#3c40a8] dark:bg-indigo-500/20 dark:text-indigo-200">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {toastMessage}
            </span>
          )}
          <button
            type="button"
            onClick={() => setBatchModalOpen(true)}
            className="hf-pill-active inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-medium transition"
          >
            Create Batch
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

      {/* 4 KPI Stat Cards (Data from Reference Dashboard) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {DASHBOARD_STATS.map((stat) => {
          const Icon = STAT_ICONS[stat.icon];
          return (
            <div
              key={stat.label}
              className="hf-card flex items-center gap-4 rounded-[24px] p-5 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#DE4342] text-white shadow-[0_6px_16px_rgba(222,67,66,0.28)]">
                <Icon className="h-5 w-5" strokeWidth={1.9} />
              </div>
              <div>
                <p className="text-[26px] font-semibold leading-tight tracking-tight text-[#DE4342] tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[12.5px] font-medium text-[#6e6e78] dark:text-zinc-300">
                  {stat.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main 2-Column Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Left ~67% Column */}
        <div className="flex flex-col gap-5 xl:col-span-8">
          <PerformanceChartCard />

          {/* Bottom 2-Card Row */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Completed Orders Card */}
            <section className="hf-card flex flex-col justify-between rounded-[28px] p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-[20px] font-medium tracking-[-0.02em] text-[#141417] dark:text-white">
                    Completed Orders
                  </h2>
                  <p className="mt-0.5 text-[12.5px] text-[#8b8b95]">
                    {orderProgress.completed.toLocaleString()} completed ·{" "}
                    {orderProgress.pending.toLocaleString()} pending
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setProgressPeriod((p) => (p === "Current" ? "Last Month" : "Current"))
                  }
                  className="hf-pill-active flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12.5px] font-medium transition"
                >
                  {progressPeriod}
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-6 space-y-5">
                {/* Bar 1: Completed Orders */}
                <div>
                  <div className="mb-2 flex items-center justify-between text-[13px] font-medium">
                    <span className="text-[#2c2c34] dark:text-zinc-200">Completed Orders</span>
                    <span className="text-[#141417] tabular-nums dark:text-white">
                      {orderProgress.completed}/{orderProgress.total} ({orderProgress.completedPct}%)
                    </span>
                  </div>
                  <div className="h-11 w-full overflow-hidden rounded-[16px] bg-[#F4F4F7] dark:bg-white/[0.06]">
                    <div
                      style={{ width: `${orderProgress.completedPct}%` }}
                      className="h-full rounded-[16px] bg-gradient-to-r from-[#E2E4FF] to-[#BDC1FF] transition-all duration-500 dark:from-indigo-400/50 dark:to-indigo-300/80"
                    />
                  </div>
                </div>

                {/* Bar 2: Pending Orders */}
                <div>
                  <div className="mb-2 flex items-center justify-between text-[13px] font-medium">
                    <span className="text-[#2c2c34] dark:text-zinc-200">Pending Orders</span>
                    <span className="text-[#141417] tabular-nums dark:text-white">
                      {orderProgress.pending}/{orderProgress.total} ({orderProgress.pendingPct}%)
                    </span>
                  </div>
                  <div className="h-11 w-full overflow-hidden rounded-[16px] bg-[#F4F4F7] dark:bg-white/[0.06]">
                    <div
                      style={{ width: `${orderProgress.pendingPct}%` }}
                      className="h-full rounded-[16px] bg-gradient-to-r from-[#FFE0EC] to-[#FFB5CE] transition-all duration-500 dark:from-pink-400/50 dark:to-pink-300/80"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Top 3 Best Selling Frames Card */}
            <section className="hf-card flex flex-col justify-between rounded-[28px] p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-[20px] font-medium tracking-[-0.02em] text-[#141417] dark:text-white">
                    Top 3 Best Selling Frames
                  </h2>
                  <p className="mt-0.5 text-[12.5px] text-[#8b8b95]">
                    Order share and growth rate
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setFramesPeriod((p) => (p === "Top 3" ? "Last Week" : "Top 3"))
                  }
                  className="hf-pill-active flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12.5px] font-medium transition"
                >
                  {framesPeriod}
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-6 space-y-4">
                {TOP_SELLING_FRAMES.map((frame) => {
                  const pct =
                    framesPeriod === "Top 3" ? frame.share : Math.round(frame.share * 0.92 * 10) / 10;
                  return (
                    <Link
                      key={frame.id}
                      href="/inventory"
                      className="group flex items-center gap-3.5 rounded-2xl p-1 transition hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4F4F7] dark:bg-white/[0.08]">
                        <span
                          className="h-3.5 w-3.5 rounded-full"
                          style={{ backgroundColor: frame.color }}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="truncate text-[13.5px] font-medium text-[#141417] dark:text-white">
                            {frame.name}
                          </p>
                          <span className="rounded-full bg-[#FFE6EE] px-2 py-0.5 text-[11px] font-medium text-[#DE4342] dark:bg-pink-500/20 dark:text-pink-200">
                            {frame.growth}
                          </span>
                        </div>
                        <div className="mt-2 h-[5px] w-full overflow-hidden rounded-full bg-[#EFEFF4] dark:bg-white/[0.08]">
                          <div
                            style={{ width: `${Math.min(100, pct * 2)}%`, backgroundColor: frame.color }}
                            className="h-full rounded-full transition-all duration-500"
                          />
                        </div>
                      </div>
                      <span className="w-16 text-right text-[21px] font-normal tracking-tight text-[#141417] tabular-nums dark:text-white">
                        {pct}%
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>
          </div>
        </div>

        {/* Right ~33% Column — Active Batches */}
        <section className="hf-card flex flex-col rounded-[28px] p-6 xl:col-span-4">
          <div className="mb-5 flex items-start justify-between gap-3">
            <div>
              <h2 className="text-[21px] font-medium tracking-[-0.02em] text-[#141417] dark:text-white">
                Active Batches
              </h2>
              <p className="mt-0.5 text-[12.5px] text-[#8b8b95]">
                Ongoing workshop batch runs
              </p>
            </div>

            <Link
              href="/batches"
              title="View all batches"
              aria-label="View all batches"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.05] bg-[#F8F8FA] text-[#141417] transition hover:bg-[#EFEFF4] dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:hover:bg-white/10"
            >
              <Maximize2 className="h-4 w-4" strokeWidth={1.8} />
            </Link>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-4">
            {DASHBOARD_BATCH_ROWS.map((batch, idx) => {
              const alerted = Boolean(remindedIds[idx]);
              return (
                <div
                  key={idx}
                  className={`flex flex-1 flex-col justify-between rounded-[22px] p-5 transition-transform duration-200 hover:-translate-y-0.5 ${
                    batchThemeClasses[batch.theme]
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#141417] dark:bg-white/15 dark:text-white">
                          Batch #{batch.batchNo}
                        </span>
                        <span className="rounded-full bg-white/70 px-2.5 py-0.5 text-[11px] font-medium text-[#4a444d] dark:bg-white/10 dark:text-zinc-200">
                          {batch.priority} Priority
                        </span>
                      </div>
                      <h3 className="mt-2.5 text-[19px] font-medium leading-[1.22] tracking-[-0.02em] text-[#141417] dark:text-white">
                        {batch.frameName} · {batch.size}
                      </h3>
                      <p className="mt-1 text-[12.5px] text-[#55525a] dark:text-zinc-300">
                        {batch.status} · Stage: {batch.stage}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setRemindedIds((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      aria-label={`Toggle alert for Batch ${batch.batchNo}`}
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition ${
                        alerted
                          ? "hf-pill-active"
                          : "bg-white/90 text-[#141417] shadow-sm hover:bg-white dark:bg-white/15 dark:text-white"
                      }`}
                    >
                      <Bell className="h-4 w-4" strokeWidth={1.9} />
                    </button>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-2 text-[12px] font-medium text-[#2c2c34] shadow-sm dark:bg-white/15 dark:text-white">
                      <Calendar className="h-3.5 w-3.5 text-[#5b5b66] dark:text-zinc-300" />
                      {batch.dueDate}
                    </span>

                    <Link
                      href="/batches"
                      className="hf-pill-active inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-medium transition"
                    >
                      View
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Bottom Batch Schedule Table (Matches Image Bottom Table Data in Current UI Card) */}
      <section className="hf-card overflow-hidden rounded-[28px] p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-[19px] font-medium tracking-[-0.02em] text-[#141417] dark:text-white">
              Batch Production Queue
            </h2>
            <p className="text-[12.5px] text-[#8b8b95]">
              Live batch assignments and cutting stages
            </p>
          </div>
          <Link
            href="/batches"
            className="hf-pill-active inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium"
          >
            All Batches
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead>
              <tr className="border-b border-black/[0.06] text-[12px] font-medium text-[#8b8b95] dark:border-white/10">
                <th className="pb-3.5 pr-4">Batch No.</th>
                <th className="pb-3.5 pr-4">Frame Name</th>
                <th className="pb-3.5 pr-4">Stage</th>
                <th className="pb-3.5 pr-4">Size</th>
                <th className="pb-3.5 pr-4">Priority</th>
                <th className="pb-3.5 pr-4">Status</th>
                <th className="pb-3.5 text-right">View</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.05] text-[13.5px] dark:divide-white/[0.06]">
              {DASHBOARD_BATCH_ROWS.map((row, idx) => (
                <tr key={idx} className="transition hover:bg-black/[0.02] dark:hover:bg-white/[0.02]">
                  <td className="py-4 pr-4 font-mono text-[12.5px] font-medium tabular-nums text-[#141417] dark:text-white">
                    #{row.batchNo}
                  </td>
                  <td className="py-4 pr-4">
                    <p className="font-medium text-[#141417] dark:text-white">{row.frameName}</p>
                    <p className="text-xs text-[#8b8b95]">{row.dueDate}</p>
                  </td>
                  <td className="py-4 pr-4">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F4F7] px-3 py-1 text-xs font-medium text-[#2c2c34] dark:bg-white/10 dark:text-zinc-200">
                      {row.stage}
                    </span>
                  </td>
                  <td className="py-4 pr-4 text-xs font-medium text-[#52525b] dark:text-zinc-300">
                    {row.size}
                  </td>
                  <td className="py-4 pr-4">
                    <span className="rounded-full bg-[#E6E8FF] px-3.5 py-1.5 text-xs font-medium text-[#3c40a8] dark:bg-indigo-500/20 dark:text-indigo-200">
                      {row.priority}
                    </span>
                  </td>
                  <td className="py-4 pr-4">
                    <span className="rounded-full bg-[#FFE3EE] px-3.5 py-1.5 text-xs font-medium text-[#a83662] dark:bg-pink-500/20 dark:text-pink-200">
                      {row.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <Link
                      href="/batches"
                      className="hf-pill-active inline-flex items-center rounded-full px-4 py-1.5 text-xs font-medium"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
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

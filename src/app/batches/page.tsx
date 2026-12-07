"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Layers, Plus, Trash2, X } from "lucide-react";
import { useHeyFrames } from "@/components/HeyFramesProvider";
import { ProductionBatch } from "@/data/heyFramesData";

const STATUS_TABS: { key: "All Batches" | ProductionBatch["status"]; badge: string }[] = [
  { key: "All Batches", badge: "+99" },
  { key: "Ongoing", badge: "7" },
  { key: "Complete", badge: "2" },
  { key: "Paused", badge: "99+" },
];

const STAGES: ProductionBatch["stage"][] = [
  "Cutting",
  "Joinery",
  "Glazing",
  "Quality Check",
  "Completed",
];

const STAGE_BADGE: Record<ProductionBatch["stage"], string> = {
  Completed: "bg-[#DCFCE7] text-[#15803D] dark:bg-emerald-500/20 dark:text-emerald-200",
  Cutting: "bg-[#FEF3C7] text-[#B45309] dark:bg-amber-500/20 dark:text-amber-200",
  Joinery: "bg-[#E6E8FF] text-[#3c40a8] dark:bg-indigo-500/20 dark:text-indigo-200",
  Glazing: "bg-[#FFE3EE] text-[#a83662] dark:bg-pink-500/20 dark:text-pink-200",
  "Quality Check": "bg-[#F1F1F5] text-[#2c2c34] dark:bg-white/10 dark:text-zinc-200",
};

const THEME_GRADIENT = {
  pink: "bg-gradient-to-br from-[#FFEDF3] via-[#FFE0EB] to-[#FFD0E1] dark:from-[#331c26] dark:via-[#2c1721] dark:to-[#24121b]",
  lavender:
    "bg-gradient-to-br from-[#EEF0FF] via-[#E2E5FF] to-[#D4D9FF] dark:from-[#1f2138] dark:via-[#1b1d32] dark:to-[#16182a]",
  rose: "bg-gradient-to-br from-[#FFEDF3] via-[#FFE2ED] to-[#FFD2E3] dark:from-[#331c27] dark:via-[#2c1722] dark:to-[#24121c]",
};

export default function BatchesPage() {
  const { batches, setBatches, users } = useHeyFrames();
  const [statusFilter, setStatusFilter] = useState<"All Batches" | ProductionBatch["status"]>(
    "All Batches"
  );
  const [priorityFilter, setPriorityFilter] = useState<"All" | "Top" | "Medium">("All");
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({});
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [frameSeries, setFrameSeries] = useState("H101");
  const [units, setUnits] = useState("100");
  const [orderQty, setOrderQty] = useState("12");
  const [priority, setPriority] = useState<"Top" | "Medium">("Top");
  const [dueDate, setDueDate] = useState("Sep 28, 2026");
  const [assignee, setAssignee] = useState(users[0]?.name ?? "Sophia Bennett");

  const filtered = batches.filter((b) => {
    const matchStatus = statusFilter === "All Batches" || b.status === statusFilter;
    const matchPriority = priorityFilter === "All" || b.priority === priorityFilter;
    return matchStatus && matchPriority;
  });

  const selectedCount = Object.values(selectedIds).filter(Boolean).length;

  const handleDeleteSelected = () => {
    if (selectedCount === 0) return;
    setBatches((prev) => prev.filter((b) => !selectedIds[b.id]));
    setSelectedIds({});
  };

  const handleAdvanceStage = (id: string) => {
    setBatches((prev) =>
      prev.map((b) => {
        if (b.id !== id) return b;
        const idx = STAGES.indexOf(b.stage);
        const nextIdx = Math.min(STAGES.length - 1, idx + 1);
        const nextStage = STAGES[nextIdx];
        const nextCompleted =
          nextStage === "Completed"
            ? b.units
            : Math.min(b.units, Math.round(((nextIdx + 1) / STAGES.length) * b.units));
        const nextStatus = nextStage === "Completed" ? "Complete" : b.status;
        return { ...b, stage: nextStage, status: nextStatus, completedUnits: nextCompleted };
      })
    );
  };

  const handleCreateBatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const count = Math.max(10, Number(units) || 100);
    const ordersCount = Math.max(1, Number(orderQty) || 6);
    const nextNo = String(56 + batches.length);
    const nextBatch: ProductionBatch = {
      id: nextNo,
      batchNo: nextNo,
      title: title.trim(),
      subtitle: `Style ${frameSeries} · ${count} frames · ${ordersCount} orders`,
      frameSeries,
      units: count,
      orderQty: ordersCount,
      completedUnits: Math.round(count * 0.25),
      dueDate: dueDate || "Sep 28, 2026",
      status: "Ongoing",
      stage: "Cutting",
      assignee,
      theme: batches.length % 2 === 0 ? "pink" : "lavender",
      priority,
    };
    setBatches((prev) => [nextBatch, ...prev]);
    setTitle("");
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header + Top Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[30px] font-medium tracking-[-0.03em] text-[#141417] sm:text-[34px] dark:text-white">
            Batches
          </h1>
          <p className="mt-0.5 text-[13.5px] text-[#8b8b95]">
            Coordinate workshop runs across cutting, joinery, glazing, and completion
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="hf-pill-active inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-medium transition"
          >
            <Plus className="h-4 w-4" />
            Create Batch
          </button>

          <button
            type="button"
            onClick={handleDeleteSelected}
            disabled={selectedCount === 0}
            className="hf-pill-active inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-medium transition disabled:opacity-50"
          >
            <Trash2 className="h-4 w-4" />
            Delete Batch{selectedCount > 0 ? ` (${selectedCount})` : ""}
          </button>
        </div>
      </div>

      {/* Status Filter Pills + Priority Filter */}
      <div className="hf-card flex flex-wrap items-center justify-between gap-3 rounded-[26px] p-4">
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
                    active ? "bg-white/25 text-white" : "bg-[#DE4342] text-white"
                  }`}
                >
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F4F4F7] px-4 py-2 text-xs font-medium text-[#3b3b44] dark:bg-white/[0.06] dark:text-zinc-300">
            <Layers className="h-3.5 w-3.5" />
            {batches.reduce((acc, b) => acc + b.units, 0)} frames
          </div>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as "All" | "Top" | "Medium")}
            aria-label="Filter by priority"
            className="rounded-full bg-[#F4F4F7] px-4 py-2 text-xs font-medium text-[#2c2c34] focus:outline-none dark:bg-[#24242e] dark:text-white"
          >
            <option value="All">Filter: All</option>
            <option value="Top">Priority: Top</option>
            <option value="Medium">Priority: Medium</option>
          </select>
        </div>
      </div>

      {/* Pastel Batch Cards Grid (Current System UI + Image Batch Data) */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {filtered.map((batch) => {
          const pct = Math.round((batch.completedUnits / batch.units) * 100);
          const isChecked = Boolean(selectedIds[batch.id]);
          return (
            <div
              key={batch.id}
              className={`flex flex-col justify-between rounded-[28px] p-6 shadow-[0_10px_30px_rgba(17,17,24,0.04)] transition-transform duration-200 hover:-translate-y-0.5 ${
                THEME_GRADIENT[batch.theme]
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() =>
                      setSelectedIds((prev) => ({ ...prev, [batch.id]: !prev[batch.id] }))
                    }
                    aria-label={`Select batch ${batch.batchNo}`}
                    className="h-4 w-4 rounded accent-[#DE4342]"
                  />
                  <span className="rounded-full bg-white/85 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#141417] dark:bg-white/15 dark:text-white">
                    Batch #{batch.batchNo}
                  </span>
                  <span className="rounded-full bg-white/75 px-2.5 py-0.5 text-[11px] font-medium text-[#3a363f] dark:bg-white/15 dark:text-zinc-200">
                    Style: {batch.frameSeries}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      STAGE_BADGE[batch.stage]
                    }`}
                  >
                    {batch.stage}
                  </span>
                </div>
                <h2 className="mt-3 text-[22px] font-medium leading-tight tracking-[-0.02em] text-[#141417] dark:text-white">
                  {batch.title}
                </h2>
                <p className="mt-1 text-[13px] text-[#55525a] dark:text-zinc-300">
                  Status: <strong className="font-medium">{batch.status}</strong> · Priority:{" "}
                  <strong className="font-medium">{batch.priority}</strong>
                </p>
              </div>

              {/* Frames Qty / Order Qty + Progress Bar */}
              <div className="mt-5 grid grid-cols-2 gap-3 rounded-[18px] bg-white/65 p-3.5 text-xs dark:bg-black/20">
                <div>
                  <p className="text-[#6e6a74] dark:text-zinc-400">Frames Qty</p>
                  <p className="mt-0.5 text-base font-semibold tabular-nums text-[#141417] dark:text-white">
                    {batch.units}
                  </p>
                </div>
                <div>
                  <p className="text-[#6e6a74] dark:text-zinc-400">Order Qty</p>
                  <p className="mt-0.5 text-base font-semibold tabular-nums text-[#141417] dark:text-white">
                    {batch.orderQty}
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <div className="mb-2 flex items-center justify-between text-xs font-medium text-[#3a363f] dark:text-zinc-200">
                  <span>
                    {batch.completedUnits} / {batch.units} frames completed
                  </span>
                  <span className="tabular-nums">{pct}%</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-white/75 dark:bg-black/25">
                  <div
                    style={{ width: `${pct}%` }}
                    className="h-full rounded-full bg-[#111114] transition-all duration-500 dark:bg-white"
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-2 text-xs font-medium text-[#2c2c34] shadow-sm dark:bg-white/15 dark:text-white">
                  <Calendar className="h-3.5 w-3.5" />
                  {batch.dueDate}
                </span>

                <div className="flex items-center gap-2">
                  <Link
                    href={`/batches/${batch.id}`}
                    className="hf-pill-active rounded-full px-4 py-2 text-xs font-medium transition"
                  >
                    View
                  </Link>
                  <button
                    type="button"
                    disabled={batch.stage === "Completed"}
                    onClick={() => handleAdvanceStage(batch.id)}
                    className="hf-pill-active inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition disabled:opacity-50"
                  >
                    {batch.stage === "Completed" ? "Completed" : "Advance"}
                    {batch.stage !== "Completed" && <ArrowRight className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Batch Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-sm">
          <div className="hf-card w-full max-w-md rounded-[28px] p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#141417] dark:text-white">
                Create Production Batch
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full p-1.5 text-[#8b8b95] hover:bg-black/5 dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleCreateBatch} className="space-y-4">
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Batch Name (e.g. Facebook, Manal)"
                className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-2.5 text-sm text-[#141417] focus:outline-none dark:bg-white/[0.07] dark:text-white"
              />
              <div className="grid grid-cols-3 gap-3">
                <input
                  value={frameSeries}
                  onChange={(e) => setFrameSeries(e.target.value)}
                  placeholder="Style (H101)"
                  className="w-full rounded-2xl bg-[#F4F4F7] px-3 py-2.5 text-sm text-[#141417] focus:outline-none dark:bg-white/[0.07] dark:text-white"
                />
                <input
                  type="number"
                  min="10"
                  value={units}
                  onChange={(e) => setUnits(e.target.value)}
                  placeholder="Frames Qty"
                  className="w-full rounded-2xl bg-[#F4F4F7] px-3 py-2.5 text-sm text-[#141417] focus:outline-none dark:bg-white/[0.07] dark:text-white"
                />
                <input
                  type="number"
                  min="1"
                  value={orderQty}
                  onChange={(e) => setOrderQty(e.target.value)}
                  placeholder="Order Qty"
                  className="w-full rounded-2xl bg-[#F4F4F7] px-3 py-2.5 text-sm text-[#141417] focus:outline-none dark:bg-white/[0.07] dark:text-white"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as "Top" | "Medium")}
                  className="w-full rounded-2xl bg-[#F4F4F7] px-3 py-2.5 text-sm text-[#141417] focus:outline-none dark:bg-[#24242e] dark:text-white"
                >
                  <option value="Top">Top</option>
                  <option value="Medium">Medium</option>
                </select>
                <input
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  placeholder="Due Date"
                  className="w-full rounded-2xl bg-[#F4F4F7] px-3 py-2.5 text-sm text-[#141417] focus:outline-none dark:bg-white/[0.07] dark:text-white"
                />
                <select
                  value={assignee}
                  onChange={(e) => setAssignee(e.target.value)}
                  className="w-full rounded-2xl bg-[#F4F4F7] px-3 py-2.5 text-sm text-[#141417] focus:outline-none dark:bg-[#24242e] dark:text-white"
                >
                  {users.map((u) => (
                    <option key={u.id} value={u.name}>
                      {u.name}
                    </option>
                  ))}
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
                  Launch Batch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import React, { Suspense, use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Boxes,
  CheckCircle2,
  Pause,
  Play,
  Trash2,
} from "lucide-react";
import { useHeyFrames } from "@/components/HeyFramesProvider";
import { BATCH_DETAILS_SPEC, ProductionBatch } from "@/data/heyFramesData";

const STAGE_BADGE: Record<ProductionBatch["stage"], string> = {
  Completed: "bg-[#DCFCE7] text-[#15803D] dark:bg-emerald-500/20 dark:text-emerald-200",
  Cutting: "bg-[#FEF3C7] text-[#B45309] dark:bg-amber-500/20 dark:text-amber-200",
  Joinery: "bg-[#E6E8FF] text-[#3c40a8] dark:bg-indigo-500/20 dark:text-indigo-200",
  Glazing: "bg-[#FFE3EE] text-[#a83662] dark:bg-pink-500/20 dark:text-pink-200",
  "Quality Check": "bg-[#F1F1F5] text-[#2c2c34] dark:bg-white/10 dark:text-zinc-200",
};

function BatchDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { batches, setBatches, setInventory } = useHeyFrames();
  const [stageFilter, setStageFilter] = useState<"All" | ProductionBatch["stage"]>("All");
  const [toast, setToast] = useState<string | null>(null);

  const currentBatch =
    batches.find((b) => b.id === id || b.batchNo === id) ?? batches[0];

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  if (!currentBatch) {
    return (
      <div className="hf-card rounded-[28px] p-8 text-center">
        <p className="text-sm text-[#8b8b95]">Batch not found.</p>
        <Link
          href="/batches"
          className="hf-pill-active mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Batches
        </Link>
      </div>
    );
  }

  const handleComplete = () => {
    setBatches((prev) =>
      prev.map((b) =>
        b.id === currentBatch.id
          ? { ...b, status: "Complete", stage: "Completed", completedUnits: b.units }
          : b
      )
    );
    showToast(`Batch #${currentBatch.batchNo} marked as Complete`);
  };

  const handleTogglePause = () => {
    const nextStatus = currentBatch.status === "Paused" ? "Ongoing" : "Paused";
    setBatches((prev) =>
      prev.map((b) => (b.id === currentBatch.id ? { ...b, status: nextStatus } : b))
    );
    showToast(`Batch #${currentBatch.batchNo} set to ${nextStatus}`);
  };

  const handleDelete = () => {
    setBatches((prev) => prev.filter((b) => b.id !== currentBatch.id));
    router.push("/batches");
  };

  const handleUseInventory = () => {
    setInventory((prev) =>
      prev.map((item, idx) =>
        idx === 0
          ? { ...item, stock: Math.max(0, item.stock - 50) }
          : item
      )
    );
    showToast(
      `${BATCH_DETAILS_SPEC.moldingFeetRequired.toLocaleString()} ft molding allocated from Inventory`
    );
  };

  const tableRows = batches.filter(
    (b) => stageFilter === "All" || b.stage === stageFilter
  );

  return (
    <div className="space-y-6">
      {/* Breadcrumb Header + Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/batches"
            aria-label="Back to Batches"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-[#141417] shadow-sm transition hover:bg-white dark:bg-white/10 dark:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#8b8b95]">
              <Link href="/batches" className="hover:text-[#DE4342]">
                Batches
              </Link>
              <span>/</span>
              <span>Batch Information</span>
            </div>
            <h1 className="text-[26px] font-medium tracking-[-0.03em] text-[#141417] sm:text-[32px] dark:text-white">
              Batches / Batch Information
            </h1>
          </div>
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
            onClick={handleComplete}
            className="hf-pill-active inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-medium transition"
          >
            <CheckCircle2 className="h-4 w-4" />
            Complete
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="hf-pill-active inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-medium transition"
          >
            <Trash2 className="h-4 w-4" />
            Delete
          </button>
          <button
            type="button"
            onClick={handleTogglePause}
            className="hf-pill-active inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-medium transition"
          >
            {currentBatch.status === "Paused" ? (
              <>
                <Play className="h-4 w-4" />
                Resume
              </>
            ) : (
              <>
                <Pause className="h-4 w-4" />
                Pause
              </>
            )}
          </button>
        </div>
      </div>

      {/* Top Information Card: Batch Header + Minimal Hairline Table + Molding Summary */}
      <section className="hf-card rounded-[28px] p-5 sm:p-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#141417] dark:text-white">
              Batch # {currentBatch.batchNo} ({currentBatch.title})
            </h2>
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                STAGE_BADGE[currentBatch.stage]
              }`}
            >
              {currentBatch.stage}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="text-xs font-semibold text-[#2c2c34] dark:text-zinc-200">
              Total Quantity: <span className="tabular-nums">{currentBatch.units}</span>
            </span>
            <span className="text-xs font-semibold text-[#2c2c34] dark:text-zinc-200">
              Total Orders: <span className="tabular-nums">{currentBatch.orderQty} Orders</span>
            </span>
            <select
              value={stageFilter}
              onChange={(e) =>
                setStageFilter(e.target.value as "All" | ProductionBatch["stage"])
              }
              aria-label="Filter batch rows by stage"
              className="rounded-full bg-[#F4F4F7] px-4 py-2 text-xs font-medium text-[#2c2c34] focus:outline-none dark:bg-[#24242e] dark:text-white"
            >
              <option value="All">Filter: All Stages</option>
              <option value="Completed">Completed</option>
              <option value="Cutting">Cutting</option>
              <option value="Joinery">Joinery</option>
              <option value="Glazing">Glazing</option>
              <option value="Quality Check">Quality Check</option>
            </select>
          </div>
        </div>

        {/* Clean Hairline Table (Current System Table UI) */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left">
            <thead>
              <tr className="border-b border-black/[0.06] text-[12px] font-medium text-[#8b8b95] dark:border-white/10">
                <th className="pb-3.5 pr-4">Batch No.</th>
                <th className="pb-3.5 pr-4">Style</th>
                <th className="pb-3.5 pr-4">Batch Name</th>
                <th className="pb-3.5 pr-4">Status</th>
                <th className="pb-3.5 pr-4">Stage</th>
                <th className="pb-3.5 pr-4">Frames Qty</th>
                <th className="pb-3.5 pr-4">Order Qty</th>
                <th className="pb-3.5 pr-4">Priority</th>
                <th className="pb-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.05] text-[13.5px] dark:divide-white/[0.06]">
              {tableRows.map((row) => {
                const isCurrent = row.id === currentBatch.id;
                return (
                  <tr
                    key={row.id}
                    className={`transition hover:bg-black/[0.02] dark:hover:bg-white/[0.02] ${
                      isCurrent ? "bg-[#FFF4F4]/60 dark:bg-white/[0.03]" : ""
                    }`}
                  >
                    <td className="py-3.5 pr-4 font-mono text-[12.5px] font-semibold tabular-nums text-[#141417] dark:text-white">
                      {row.batchNo}
                    </td>
                    <td className="py-3.5 pr-4 font-medium text-[#141417] dark:text-zinc-100">
                      {row.frameSeries}
                    </td>
                    <td className="py-3.5 pr-4 font-medium text-[#141417] dark:text-white">
                      {row.title}
                    </td>
                    <td className="py-3.5 pr-4 text-xs font-medium text-[#3b3b44] dark:text-zinc-300">
                      {row.status}
                    </td>
                    <td className="py-3.5 pr-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                          STAGE_BADGE[row.stage]
                        }`}
                      >
                        {row.stage}
                      </span>
                    </td>
                    <td className="py-3.5 pr-4 font-medium tabular-nums text-[#141417] dark:text-white">
                      {row.units}
                    </td>
                    <td className="py-3.5 pr-4 font-medium tabular-nums text-[#141417] dark:text-white">
                      {row.orderQty}
                    </td>
                    <td className="py-3.5 pr-4">
                      <span className="rounded-full bg-[#E6E8FF] px-3 py-1 text-xs font-medium text-[#3c40a8] dark:bg-indigo-500/20 dark:text-indigo-200">
                        {row.priority}
                      </span>
                    </td>
                    <td className="py-3.5 text-right">
                      <Link
                        href={`/batches/${row.id}`}
                        className={`inline-flex items-center rounded-full px-4 py-1.5 text-xs font-medium transition ${
                          isCurrent
                            ? "hf-pill-active"
                            : "bg-[#F4F4F7] text-[#141417] hover:bg-[#DE4342] hover:text-white dark:bg-white/10 dark:text-white"
                        }`}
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

        {/* Molding Required Calculation Row */}
        <div className="mt-7 grid grid-cols-1 items-center gap-4 border-t border-black/[0.06] pt-6 md:grid-cols-3 dark:border-white/10">
          <div className="flex items-center justify-between gap-4 rounded-[20px] bg-gradient-to-br from-[#FFEDF3] to-[#FFD6E5] p-4 dark:from-[#331c26] dark:to-[#24121b]">
            <div>
              <p className="text-xs font-medium text-[#5a424c] dark:text-pink-200/80">
                Total inches of molding required
              </p>
              <p className="mt-0.5 text-[11px] text-[#7a616c] dark:text-pink-200/60">
                Total wood * pcs
              </p>
            </div>
            <span className="rounded-2xl bg-white/90 px-4 py-2 text-[22px] font-semibold tabular-nums text-[#141417] shadow-sm dark:bg-white/15 dark:text-white">
              {BATCH_DETAILS_SPEC.moldingInchesRequired}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 rounded-[20px] bg-gradient-to-br from-[#EEF0FF] to-[#D6DBFF] p-4 dark:from-[#1f2138] dark:to-[#16182a]">
            <div>
              <p className="text-xs font-medium text-[#4a4e72] dark:text-indigo-200/80">
                Total Feet of molding required
              </p>
              <p className="mt-0.5 text-[11px] text-[#6a6e92] dark:text-indigo-200/60">
                Moldings in inch / 12
              </p>
            </div>
            <span className="rounded-2xl bg-white/90 px-4 py-2 text-[22px] font-semibold tabular-nums text-[#141417] shadow-sm dark:bg-white/15 dark:text-white">
              {BATCH_DETAILS_SPEC.moldingFeetRequired}
            </span>
          </div>

          <div className="flex justify-start md:justify-end">
            <button
              type="button"
              onClick={handleUseInventory}
              className="hf-pill-active inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition"
            >
              <Boxes className="h-4 w-4" />
              Use Inventory
            </button>
          </div>
        </div>
      </section>

      {/* Bottom Batch Details 3-Column Card */}
      <section className="hf-card rounded-[28px] p-6 sm:p-7">
        <h2 className="mb-6 text-[20px] font-semibold tracking-[-0.02em] text-[#141417] dark:text-white">
          Batch Details
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Column 1: Frame Details */}
          <div className="rounded-[22px] bg-[#F5F5F8] p-5 dark:bg-white/[0.05]">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#8b8b95]">
              Frame Details
            </h3>
            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-[#63636e] dark:text-zinc-400">Frame id</dt>
                <dd className="font-semibold tabular-nums text-[#141417] dark:text-white">
                  {BATCH_DETAILS_SPEC.frameDetails.frameId}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#63636e] dark:text-zinc-400">Frame Material</dt>
                <dd className="font-semibold text-[#141417] dark:text-white">
                  {BATCH_DETAILS_SPEC.frameDetails.material}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#63636e] dark:text-zinc-400">Frame Lip Size</dt>
                <dd className="font-semibold tabular-nums text-[#141417] dark:text-white">
                  {BATCH_DETAILS_SPEC.frameDetails.lipSize}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#63636e] dark:text-zinc-400">Frame color</dt>
                <dd className="font-semibold text-[#141417] dark:text-white">
                  {BATCH_DETAILS_SPEC.frameDetails.color}
                </dd>
              </div>
            </dl>
          </div>

          {/* Column 2: Area Details */}
          <div className="rounded-[22px] bg-[#F5F5F8] p-5 dark:bg-white/[0.05]">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#8b8b95]">
              Area Details
            </h3>
            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-[#63636e] dark:text-zinc-400">Outer Width</dt>
                <dd className="font-semibold tabular-nums text-[#141417] dark:text-white">
                  {BATCH_DETAILS_SPEC.areaDetails.outerWidth}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#63636e] dark:text-zinc-400">Outer Height</dt>
                <dd className="font-semibold tabular-nums text-[#141417] dark:text-white">
                  {BATCH_DETAILS_SPEC.areaDetails.outerHeight}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#63636e] dark:text-zinc-400">Image Width</dt>
                <dd className="font-semibold tabular-nums text-[#141417] dark:text-white">
                  {BATCH_DETAILS_SPEC.areaDetails.imageWidth}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#63636e] dark:text-zinc-400">Image height</dt>
                <dd className="font-semibold tabular-nums text-[#141417] dark:text-white">
                  {BATCH_DETAILS_SPEC.areaDetails.imageHeight}
                </dd>
              </div>
            </dl>
          </div>

          {/* Column 3: Qty Details */}
          <div className="rounded-[22px] bg-[#F5F5F8] p-5 dark:bg-white/[0.05]">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#8b8b95]">
              Qty Details
            </h3>
            <dl className="space-y-3 text-sm">
              {BATCH_DETAILS_SPEC.qtyDetails.map((row) => (
                <div key={row.label} className="flex items-center justify-between">
                  <dt className="text-[#63636e] dark:text-zinc-400">{row.label}</dt>
                  <dd className="font-semibold tabular-nums text-[#141417] dark:text-white">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function BatchDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="hf-card h-64 rounded-[28px]" />}>
      <BatchDetailContent params={params} />
    </Suspense>
  );
}

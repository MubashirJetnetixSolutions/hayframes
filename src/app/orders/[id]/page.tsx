"use client";

import React, { Suspense, use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  Pause,
  Play,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { useHeyFrames } from "@/components/HeyFramesProvider";
import { CreateNewOrderModal } from "@/components/DashboardModals";

const PROCESS_STEPS = [
  "Picking",
  "Cutting",
  "Joining",
  "Assembling",
  "Packaging",
  "Boxing",
] as const;

type ProcessStep = (typeof PROCESS_STEPS)[number];

const ORDER_SPEC_DETAILS = {
  glassName: "Regular",
  withPaper: "Yes",
  mat: "Yes",
  framePrice: "0",
  mediaId: "-",
  glassPrice: "0",
  paperPrice: "0",
  isCm: "-",
  frameDetails: [
    { label: "Frame id", value: "71" },
    { label: "Frame Size", value: "6" },
    { label: "Frame Lip Size", value: "0.4" },
    { label: "Frame Color", value: "Black" },
    { label: "Frame Material", value: "Polyurethane" },
    { label: "First Mat Size", value: "0" },
    { label: "Second Mat Size", value: "0" },
    { label: "Third Mat Size", value: "0" },
  ],
  areaMediaDetails: [
    { label: "Paper Name", value: "A Canvas Media with Matt Finish Paper" },
    { label: "Hardware", value: "Wire + Hook" },
    { label: "Hardware Price", value: "0" },
    { label: "Outer Width", value: "19.2" },
    { label: "Outer Height", value: "21.2" },
    { label: "Image Width", value: "8" },
    { label: "Image height", value: "10" },
    { label: "Packaging", value: "Standard" },
  ],
};

function OrderDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { orders, setOrders } = useHeyFrames();

  const currentOrder = orders.find((o) => o.id === id) ?? orders[0];

  const [currentStepIdx, setCurrentStepIdx] = useState<number>(1); // 0: Picking (Completed), 1: Cutting (Current)
  const [stepFilter, setStepFilter] = useState<"Overview" | ProcessStep>("Overview");
  const [priority, setPriority] = useState<"Top" | "High" | "Standard">(
    currentOrder?.priority ?? "Top"
  );
  const [notes, setNotes] = useState("");
  const [printPreviewOpen, setPrintPreviewOpen] = useState(false);
  const [createOrderOpen, setCreateOrderOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  if (!currentOrder) {
    return (
      <div className="hf-card rounded-[28px] p-8 text-center">
        <p className="text-sm text-[#8b8b95]">Order not found.</p>
        <Link
          href="/orders"
          className="hf-pill-active mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Orders
        </Link>
      </div>
    );
  }

  const handleRemoveBatches = () => {
    setOrders((prev) =>
      prev.map((o) => (o.id === currentOrder.id ? { ...o, batchId: "-" } : o))
    );
    showToast(`Batch removed from Order #${currentOrder.id}`);
  };

  const handleTogglePause = () => {
    const nextStatus = currentOrder.status === "Paused" ? "Ongoing" : "Paused";
    setOrders((prev) =>
      prev.map((o) => (o.id === currentOrder.id ? { ...o, status: nextStatus } : o))
    );
    showToast(`Order #${currentOrder.id} ${nextStatus === "Paused" ? "paused" : "resumed"}`);
  };

  const handlePriorityChange = (nextPriority: "Top" | "High" | "Standard") => {
    setPriority(nextPriority);
    setOrders((prev) =>
      prev.map((o) =>
        o.id === currentOrder.id ? { ...o, priority: nextPriority } : o
      )
    );
  };

  const visibleSteps =
    stepFilter === "Overview"
      ? PROCESS_STEPS
      : PROCESS_STEPS.filter((s) => s === stepFilter);

  return (
    <div className="space-y-6">
      {/* Breadcrumb Header + Remove Batches Button */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/orders"
            aria-label="Back to Orders"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-[#141417] shadow-sm transition hover:bg-white dark:bg-white/10 dark:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#8b8b95]">
              <Link href="/orders" className="hover:text-[#DE4342]">
                Orders
              </Link>
              <span>/</span>
              <span>Order Information</span>
            </div>
            <h1 className="text-[26px] font-medium tracking-[-0.03em] text-[#141417] sm:text-[32px] dark:text-white">
              Order / Order Information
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
            onClick={handleRemoveBatches}
            className="hf-pill-active inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium transition"
          >
            <Trash2 className="h-4 w-4" />
            Remove Batches
          </button>
        </div>
      </div>

      {/* Main Order Information + Process Pipeline Card */}
      <section className="hf-card rounded-[28px] p-5 sm:p-7">
        {/* Order ID + Tag / Batch / Steps / Priority */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.06] pb-5 dark:border-white/10">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#141417] dark:text-white">
              Order ID # {currentOrder.id}
            </h2>
            <span className="rounded-full bg-[#FFE3EE] px-3 py-1 text-xs font-medium text-[#a83662] dark:bg-pink-500/20 dark:text-pink-200">
              {currentOrder.status}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#F4F4F7] px-3.5 py-1.5 text-xs font-medium text-[#2c2c34] dark:bg-white/10 dark:text-zinc-200">
              Tag: <strong>{currentOrder.tag}</strong>
            </span>
            <span className="rounded-full bg-[#F4F4F7] px-3.5 py-1.5 font-mono text-xs font-medium text-[#2c2c34] dark:bg-white/10 dark:text-zinc-200">
              Batch # {currentOrder.batchId}
            </span>

            <div className="flex items-center gap-1.5 text-xs">
              <span className="font-medium text-[#8b8b95]">Steps:</span>
              <select
                value={stepFilter}
                onChange={(e) =>
                  setStepFilter(e.target.value as "Overview" | ProcessStep)
                }
                className="rounded-full bg-[#F4F4F7] px-3.5 py-1.5 text-xs font-medium text-[#2c2c34] focus:outline-none dark:bg-[#24242e] dark:text-white"
              >
                <option value="Overview">Overview</option>
                {PROCESS_STEPS.map((step) => (
                  <option key={step} value={step}>
                    {step}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1.5 text-xs">
              <span className="font-medium text-[#8b8b95]">Priority:</span>
              <select
                value={priority}
                onChange={(e) =>
                  handlePriorityChange(e.target.value as "Top" | "High" | "Standard")
                }
                className="rounded-full bg-[#F4F4F7] px-3.5 py-1.5 text-xs font-medium text-[#2c2c34] focus:outline-none dark:bg-[#24242e] dark:text-white"
              >
                <option value="Top">Top</option>
                <option value="High">High</option>
                <option value="Standard">Standard</option>
              </select>
            </div>
          </div>
        </div>

        {/* 6-Column Order Metadata Grid */}
        <div className="grid grid-cols-2 gap-4 border-b border-black/[0.06] py-5 text-xs sm:grid-cols-3 lg:grid-cols-6 dark:border-white/10">
          <div>
            <p className="text-[#8b8b95]">Customer Name</p>
            <p className="mt-1 font-semibold text-[#141417] dark:text-white">
              {currentOrder.customer}
            </p>
          </div>
          <div>
            <p className="text-[#8b8b95]">Frame Name</p>
            <p className="mt-1 font-semibold text-[#141417] dark:text-white">
              {currentOrder.frameStyle}
            </p>
          </div>
          <div>
            <p className="text-[#8b8b95]">Size</p>
            <p className="mt-1 font-semibold text-[#141417] dark:text-white">
              {currentOrder.dimensions}
            </p>
          </div>
          <div>
            <p className="text-[#8b8b95]">Glass Name</p>
            <p className="mt-1 font-semibold text-[#141417] dark:text-white">
              {ORDER_SPEC_DETAILS.glassName}
            </p>
          </div>
          <div>
            <p className="text-[#8b8b95]">With Paper</p>
            <p className="mt-1 font-semibold text-[#141417] dark:text-white">
              {ORDER_SPEC_DETAILS.withPaper}
            </p>
          </div>
          <div>
            <p className="text-[#8b8b95]">Print url</p>
            <button
              type="button"
              onClick={() => setPrintPreviewOpen(true)}
              className="mt-1 inline-flex items-center gap-1 font-semibold text-[#DE4342] hover:underline"
            >
              <Eye className="h-3.5 w-3.5" />
              View
            </button>
          </div>

          <div>
            <p className="text-[#8b8b95]">Mat</p>
            <p className="mt-1 font-semibold text-[#141417] dark:text-white">
              {ORDER_SPEC_DETAILS.mat}
            </p>
          </div>
          <div>
            <p className="text-[#8b8b95]">Frame Price</p>
            <p className="mt-1 font-semibold tabular-nums text-[#141417] dark:text-white">
              {ORDER_SPEC_DETAILS.framePrice}
            </p>
          </div>
          <div>
            <p className="text-[#8b8b95]">Media Id</p>
            <p className="mt-1 font-semibold text-[#141417] dark:text-white">
              {ORDER_SPEC_DETAILS.mediaId}
            </p>
          </div>
          <div>
            <p className="text-[#8b8b95]">Glass Price</p>
            <p className="mt-1 font-semibold tabular-nums text-[#141417] dark:text-white">
              {ORDER_SPEC_DETAILS.glassPrice}
            </p>
          </div>
          <div>
            <p className="text-[#8b8b95]">Paper Price</p>
            <p className="mt-1 font-semibold tabular-nums text-[#141417] dark:text-white">
              {ORDER_SPEC_DETAILS.paperPrice}
            </p>
          </div>
          <div>
            <p className="text-[#8b8b95]">Is Cm</p>
            <p className="mt-1 font-semibold text-[#141417] dark:text-white">
              {ORDER_SPEC_DETAILS.isCm}
            </p>
          </div>
        </div>

        {/* Process Status Pipeline */}
        <div className="space-y-5 pt-6">
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#52525e] dark:text-zinc-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
              Completed
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
              Current
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#D4D4DC] dark:bg-white/25" />
              Pending
            </span>
          </div>

          {/* 6 Process Steps */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {visibleSteps.map((step) => {
              const realIdx = PROCESS_STEPS.indexOf(step);
              const state =
                realIdx < currentStepIdx
                  ? "completed"
                  : realIdx === currentStepIdx
                    ? "current"
                    : "pending";
              const pillClasses =
                state === "completed"
                  ? "bg-[#DCFCE7] text-[#15803D] ring-1 ring-emerald-500/20 dark:bg-emerald-500/20 dark:text-emerald-200"
                  : state === "current"
                    ? "bg-[#FEF3C7] text-[#B45309] ring-1 ring-amber-500/25 dark:bg-amber-500/20 dark:text-amber-200"
                    : "bg-[#F4F4F7] text-[#52525e] hover:bg-[#EAEAF0] dark:bg-white/[0.06] dark:text-zinc-300";

              return (
                <button
                  key={step}
                  type="button"
                  onClick={() => {
                    setCurrentStepIdx(realIdx);
                    showToast(`Process step set to ${step}`);
                  }}
                  className={`rounded-2xl px-4 py-3 text-center text-xs font-semibold transition ${pillClasses}`}
                >
                  {step}
                </button>
              );
            })}
          </div>

          <p className="text-[11.5px] text-[#8b8b95]">
            These tabs show the current status of the process in which the order is currently being
            worked on. Click any step to update progress.
          </p>

          {/* Add Notes + Pause Process / Create Order Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex min-w-[260px] flex-1 items-center gap-3">
              <label className="shrink-0 text-xs font-medium text-[#52525e] dark:text-zinc-300">
                Add Notes:
              </label>
              <input
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Write workshop instructions or framing notes..."
                className="w-full max-w-md rounded-2xl bg-[#F4F4F7] px-4 py-2.5 text-sm text-[#141417] placeholder:text-[#8b8b95] focus:outline-none focus:ring-2 focus:ring-[#DE4342]/25 dark:bg-white/[0.07] dark:text-white"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleTogglePause}
                className="hf-pill-active inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium transition"
              >
                {currentOrder.status === "Paused" ? (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    Resume Process
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    Pause Process
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setCreateOrderOpen(true)}
                className="hf-pill-active inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium transition"
              >
                <Plus className="h-3.5 w-3.5" />
                Create Order
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Card: Batch Details + Framed Artwork Preview */}
      <section className="hf-card rounded-[28px] p-6 sm:p-7">
        <h2 className="mb-6 text-[20px] font-semibold tracking-[-0.02em] text-[#141417] dark:text-white">
          Batch Details
        </h2>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          {/* Column 1: Frame Specs */}
          <div className="rounded-[22px] bg-[#F5F5F8] p-5 dark:bg-white/[0.05]">
            <dl className="space-y-3 text-sm">
              {ORDER_SPEC_DETAILS.frameDetails.map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-3">
                  <dt className="text-[#63636e] dark:text-zinc-400">{item.label}</dt>
                  <dd className="font-semibold text-[#141417] dark:text-white">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Column 2: Paper, Hardware & Area Specs */}
          <div className="rounded-[22px] bg-[#F5F5F8] p-5 dark:bg-white/[0.05]">
            <dl className="space-y-3 text-sm">
              {ORDER_SPEC_DETAILS.areaMediaDetails.map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-3">
                  <dt className="text-[#63636e] dark:text-zinc-400">{item.label}</dt>
                  <dd className="text-right font-semibold text-[#141417] dark:text-white">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Column 3: Framed Print Preview */}
          <div className="flex flex-col items-center justify-center rounded-[22px] bg-[#F5F5F8] p-6 dark:bg-white/[0.05]">
            <div className="w-56 rounded-md border-[14px] border-[#3B261D] bg-[#241610] p-2 shadow-[0_18px_36px_rgba(20,16,14,0.28)] ring-2 ring-[#8C6D46]/50">
              <div className="flex aspect-[4/5] items-center justify-center border-4 border-[#A78757]/60 bg-gradient-to-br from-[#FFF2F6] to-[#FFE1EB] p-6">
                <Image
                  src="/logo.png"
                  alt="Heyframes Artwork Preview"
                  width={130}
                  height={36}
                  className="h-auto w-28 object-contain"
                />
              </div>
            </div>
            <p className="mt-4 text-xs font-medium text-[#6e6e78] dark:text-zinc-400">
              Frame Preview · {currentOrder.frameStyle} ({currentOrder.dimensions})
            </p>
          </div>
        </div>
      </section>

      {/* Print URL Preview Modal */}
      {printPreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-sm"
          onClick={() => setPrintPreviewOpen(false)}
        >
          <div
            className="hf-card w-full max-w-sm rounded-[28px] p-6 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-semibold text-[#141417] dark:text-white">
                Print Artwork Preview
              </h3>
              <button
                type="button"
                onClick={() => setPrintPreviewOpen(false)}
                className="rounded-full p-1.5 text-[#8b8b95] hover:bg-black/5 dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex aspect-[4/5] items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFF0F4] to-[#FFE0EB] p-8">
              <Image
                src="/logo.png"
                alt="Heyframes Print File"
                width={180}
                height={48}
                className="h-auto w-36 object-contain"
              />
            </div>
            <p className="mt-3 text-xs text-[#8b8b95]">
              {ORDER_SPEC_DETAILS.areaMediaDetails[0].value} · {currentOrder.dimensions}
            </p>
          </div>
        </div>
      )}

      <CreateNewOrderModal
        open={createOrderOpen}
        onClose={() => setCreateOrderOpen(false)}
        onSuccess={showToast}
      />
    </div>
  );
}

export default function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="hf-card h-64 rounded-[28px]" />}>
      <OrderDetailContent params={params} />
    </Suspense>
  );
}

"use client";

import React, { useRef, useState } from "react";
import { Check, UploadCloud, X } from "lucide-react";
import { useHeyFrames } from "@/components/HeyFramesProvider";
import { FrameOrder, ProductionBatch } from "@/data/heyFramesData";

export function AddToBatchModal({
  open,
  onClose,
  onSuccess,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: (message: string) => void;
}) {
  const { batches, setBatches } = useHeyFrames();
  const [mode, setMode] = useState<"existing" | "new">("new");
  const [selectedBatchId, setSelectedBatchId] = useState(batches[0]?.id ?? "B-204");
  const [batchName, setBatchName] = useState("");

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "new") {
      const name = batchName.trim() || `Batch #${25 + batches.length}`;
      const nextNo = String(56 + batches.length);
      const created: ProductionBatch = {
        id: nextNo,
        batchNo: nextNo,
        title: name,
        subtitle: "Style H101 · 120 frames · 12 orders",
        frameSeries: "H101",
        units: 120,
        orderQty: 12,
        completedUnits: 24,
        dueDate: "Sep 19, 2026",
        status: "Ongoing",
        stage: "Cutting",
        assignee: "Ethan Vance",
        theme: batches.length % 2 === 0 ? "pink" : "lavender",
        priority: "Top",
      };
      setBatches((prev) => [created, ...prev]);
      onSuccess(`New batch "${name}" added`);
    } else {
      const found = batches.find((b) => b.id === selectedBatchId);
      onSuccess(`Added to existing batch ${found ? found.id : selectedBatchId}`);
    }
    setBatchName("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="hf-card relative w-full max-w-md rounded-[28px] p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 rounded-full p-1.5 text-[#8b8b95] transition hover:bg-black/5 dark:hover:bg-white/10"
        >
          <X className="h-4 w-4" />
        </button>

        <h2 className="text-center text-[22px] font-semibold tracking-tight text-[#141417] dark:text-white">
          Add To Batch
        </h2>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* Existing Batch / New Batch Checkboxes */}
          <div className="flex items-center justify-center gap-6">
            <label className="flex cursor-pointer items-center gap-2.5 text-[14px] font-medium text-[#2c2c34] dark:text-zinc-200">
              <input
                type="checkbox"
                checked={mode === "existing"}
                onChange={() => setMode("existing")}
                className="h-4 w-4 rounded border-black/20 accent-[#DE4342]"
              />
              Existing Batch
            </label>

            <label className="flex cursor-pointer items-center gap-2.5 text-[14px] font-medium text-[#2c2c34] dark:text-zinc-200">
              <input
                type="checkbox"
                checked={mode === "new"}
                onChange={() => setMode("new")}
                className="h-4 w-4 rounded border-black/20 accent-[#DE4342]"
              />
              New Batch
            </label>
          </div>

          {mode === "new" ? (
            <div className="text-center">
              <label className="mb-2 block text-[13px] font-medium text-[#3b3b44] dark:text-zinc-300">
                Add Name
              </label>
              <input
                type="text"
                required
                value={batchName}
                onChange={(e) => setBatchName(e.target.value)}
                placeholder="e.g. Batch #26 · H101"
                className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-3 text-center text-sm text-[#141417] placeholder:text-[#8b8b95] focus:outline-none focus:ring-2 focus:ring-[#DE4342]/30 dark:bg-white/[0.07] dark:text-white"
              />
            </div>
          ) : (
            <div className="text-center">
              <label className="mb-2 block text-[13px] font-medium text-[#3b3b44] dark:text-zinc-300">
                Select Batch
              </label>
              <select
                value={selectedBatchId}
                onChange={(e) => setSelectedBatchId(e.target.value)}
                className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-3 text-sm text-[#141417] focus:outline-none focus:ring-2 focus:ring-[#DE4342]/30 dark:bg-[#24242e] dark:text-white"
              >
                <option value="25">Batch #25 · H101 (Cutting)</option>
                {batches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.id} · {b.title} ({b.stage})
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex justify-center pt-1">
            <button
              type="submit"
              className="hf-pill-active min-w-[160px] rounded-full px-8 py-3 text-sm font-medium transition"
            >
              Done
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function CreateNewOrderModal({
  open,
  onClose,
  onSuccess,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: (message: string) => void;
}) {
  const { orders, setOrders } = useHeyFrames();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [contact, setContact] = useState("");
  const [address, setAddress] = useState("");
  const [size, setSize] = useState("8 * 10");
  const [frameStyle, setFrameStyle] = useState("H101");
  const [glass, setGlass] = useState("Regular");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("125");
  const [dueDate, setDueDate] = useState("");
  const [leftObject, setLeftObject] = useState<"yes" | "no">("yes");
  const [fileName, setFileName] = useState<string | null>(null);

  if (!open) return null;

  const handleFilePick = (file?: File | null) => {
    if (!file) return;
    setFileName(file.name);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const customerFull = [firstName.trim() || "Muhammad", lastName.trim() || "Ali"].join(" ");
    const numericPrice = Math.max(1, Number(price.replace(/[^0-9.]/g, "")) || 125);
    const nextOrder: FrameOrder = {
      id: String(128 + orders.length).padStart(4, "0"),
      customer: customerFull,
      company: contact.trim() || address.trim() || "Walk-in Studio Order",
      frameStyle: `${frameStyle.trim() || "H101"} (${glass})`,
      dimensions: size.trim() || "8 * 10",
      quantity: 1,
      total: numericPrice,
      batchId: "52",
      status: "Ongoing",
      stage: "Cutting",
      priority: "Top",
      tag: "Studio",
      dueDate: dueDate || "Sep 19, 2026",
      createdAt: "Today",
    };
    setOrders((prev) => [nextOrder, ...prev]);
    onSuccess(`Order ${nextOrder.id} created for ${customerFull}`);
    setFirstName("");
    setLastName("");
    setContact("");
    setAddress("");
    setDescription("");
    setFileName(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="hf-card max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[28px] p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-[20px] font-semibold tracking-tight text-[#141417] dark:text-white">
              Create New Order
            </h2>
            <p className="text-xs text-[#8b8b95]">
              Enter customer details, frame specifications, and artwork upload
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-full p-1.5 text-[#8b8b95] transition hover:bg-black/5 dark:hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Row 1: 3-col Customer Name / Contact */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#2c2c34] dark:text-zinc-300">
                First Name
              </label>
              <input
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Muhammad Ali"
                className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-2.5 text-sm text-[#141417] placeholder:text-[#9c9ca6] focus:outline-none focus:ring-2 focus:ring-[#DE4342]/25 dark:bg-white/[0.07] dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#2c2c34] dark:text-zinc-300">
                Last Name
              </label>
              <input
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Muhammad Ali"
                className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-2.5 text-sm text-[#141417] placeholder:text-[#9c9ca6] focus:outline-none focus:ring-2 focus:ring-[#DE4342]/25 dark:bg-white/[0.07] dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#2c2c34] dark:text-zinc-300">
                Phone / Email
              </label>
              <input
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Muhammad Ali"
                className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-2.5 text-sm text-[#141417] placeholder:text-[#9c9ca6] focus:outline-none focus:ring-2 focus:ring-[#DE4342]/25 dark:bg-white/[0.07] dark:text-white"
              />
            </div>
          </div>

          {/* Row 2: Full-width Address / Customer Reference */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#2c2c34] dark:text-zinc-300">
              Customer Address
            </label>
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Muhammad Ali"
              className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-2.5 text-sm text-[#141417] placeholder:text-[#9c9ca6] focus:outline-none focus:ring-2 focus:ring-[#DE4342]/25 dark:bg-white/[0.07] dark:text-white"
            />
          </div>

          {/* Row 3: Size / Frame Style / Glass */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#2c2c34] dark:text-zinc-300">
                Size
              </label>
              <input
                value={size}
                onChange={(e) => setSize(e.target.value)}
                placeholder="8 * 10"
                className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-2.5 text-sm text-[#141417] placeholder:text-[#9c9ca6] focus:outline-none focus:ring-2 focus:ring-[#DE4342]/25 dark:bg-white/[0.07] dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#2c2c34] dark:text-zinc-300">
                Frame Style
              </label>
              <input
                value={frameStyle}
                onChange={(e) => setFrameStyle(e.target.value)}
                placeholder="H101"
                className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-2.5 text-sm text-[#141417] placeholder:text-[#9c9ca6] focus:outline-none focus:ring-2 focus:ring-[#DE4342]/25 dark:bg-white/[0.07] dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#2c2c34] dark:text-zinc-300">
                Glass
              </label>
              <select
                value={glass}
                onChange={(e) => setGlass(e.target.value)}
                className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-2.5 text-sm text-[#141417] focus:outline-none focus:ring-2 focus:ring-[#DE4342]/25 dark:bg-[#24242e] dark:text-white"
              >
                <option value="Regular">Regular</option>
                <option value="UV-99 Museum">UV-99 Museum</option>
                <option value="Anti-Glare">Anti-Glare</option>
                <option value="Acrylic">Acrylic</option>
              </select>
            </div>
          </div>

          {/* Row 4: Description */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#2c2c34] dark:text-zinc-300">
              Description
            </label>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Details"
              className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-2.5 text-sm text-[#141417] placeholder:text-[#9c9ca6] focus:outline-none focus:ring-2 focus:ring-[#DE4342]/25 dark:bg-white/[0.07] dark:text-white"
            />
          </div>

          {/* Row 5: Price / Due Date / Customer left object to frame? */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#2c2c34] dark:text-zinc-300">
                Price
              </label>
              <div className="flex items-center rounded-2xl bg-[#F4F4F7] px-4 py-2.5 dark:bg-white/[0.07]">
                <span className="mr-1.5 text-sm text-[#8b8b95]">$</span>
                <input
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="125"
                  className="w-full bg-transparent text-sm text-[#141417] placeholder:text-[#9c9ca6] focus:outline-none dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#2c2c34] dark:text-zinc-300">
                Due Date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-2.5 text-sm text-[#141417] focus:outline-none focus:ring-2 focus:ring-[#DE4342]/25 dark:bg-white/[0.07] dark:text-white"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-medium text-[#2c2c34] dark:text-zinc-300">
                Customer left object to frame?
              </label>
              <div className="flex items-center gap-5 py-1.5">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-[#2c2c34] dark:text-zinc-200">
                  <input
                    type="checkbox"
                    checked={leftObject === "yes"}
                    onChange={() => setLeftObject("yes")}
                    className="h-4 w-4 rounded accent-[#DE4342]"
                  />
                  Yes
                </label>
                <label className="flex cursor-pointer items-center gap-2 text-sm text-[#2c2c34] dark:text-zinc-200">
                  <input
                    type="checkbox"
                    checked={leftObject === "no"}
                    onChange={() => setLeftObject("no")}
                    className="h-4 w-4 rounded accent-[#DE4342]"
                  />
                  No
                </label>
              </div>
            </div>
          </div>

          {/* Row 6: Insert Image Upload Dropzone */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#2c2c34] dark:text-zinc-300">
              Insert Image
            </label>
            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                handleFilePick(e.dataTransfer.files?.[0]);
              }}
              className="flex cursor-pointer flex-col items-center justify-center rounded-[22px] border border-dashed border-black/15 bg-[#F7F7FA] px-4 py-8 text-center transition hover:border-[#DE4342]/60 hover:bg-[#FFF5F5] dark:border-white/15 dark:bg-white/[0.04] dark:hover:bg-white/[0.07]"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".jpg,.jpeg,.png,.pdf"
                className="hidden"
                onChange={(e) => handleFilePick(e.target.files?.[0])}
              />
              <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#52525b] shadow-sm dark:bg-white/10 dark:text-zinc-200">
                {fileName ? <Check className="h-4 w-4 text-[#DE4342]" /> : <UploadCloud className="h-4 w-4" />}
              </div>
              {fileName ? (
                <p className="text-xs font-medium text-[#141417] dark:text-white">
                  Selected: <span className="text-[#DE4342]">{fileName}</span>
                </p>
              ) : (
                <>
                  <p className="text-xs font-medium text-[#2c2c34] dark:text-zinc-200">
                    <span className="text-[#DE4342]">Select a JPG, PNG or PDF file to upload</span> or drag
                    and drop
                  </p>
                  <p className="mt-1 text-[11px] text-[#8b8b95]">(Max upload file size: 10MB)</p>
                </>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-[#F4F4F7] px-5 py-2.5 text-xs font-medium text-[#2c2c34] transition hover:bg-[#EAEAF0] dark:bg-white/10 dark:text-zinc-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="hf-pill-active rounded-full px-6 py-2.5 text-xs font-medium transition"
            >
              Create Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

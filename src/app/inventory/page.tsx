"use client";

import React, { useState } from "react";
import { AlertTriangle, PackagePlus, Plus, X } from "lucide-react";
import { useHeyFrames } from "@/components/HeyFramesProvider";
import { InventoryItem } from "@/data/heyFramesData";

const CATEGORIES: ("All" | InventoryItem["category"])[] = [
  "All",
  "Moulding",
  "Glazing",
  "Matboard",
  "Hardware",
];

export default function InventoryPage() {
  const { inventory, setInventory, settings } = useHeyFrames();
  const [category, setCategory] = useState<"All" | InventoryItem["category"]>("All");
  const [modalOpen, setModalOpen] = useState(false);

  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [newCat, setNewCat] = useState<InventoryItem["category"]>("Moulding");
  const [stock, setStock] = useState("250");
  const [capacity, setCapacity] = useState("600");
  const [unit, setUnit] = useState("ft");

  const currencySymbol = settings.currency === "EUR" ? "€" : settings.currency === "GBP" ? "£" : "$";

  const filtered = inventory.filter((item) => category === "All" || item.category === category);
  const lowStockCount = inventory.filter((i) => i.stock <= i.reorderPoint).length;

  const handleRestock = (id: string) => {
    setInventory((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, stock: Math.min(item.capacity, item.stock + 100) }
          : item
      )
    );
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const newItem: InventoryItem = {
      id: `INV-0${inventory.length + 1}`,
      sku: sku.trim() || `HF-MAT-${100 + inventory.length}`,
      name: name.trim(),
      category: newCat,
      stock: Math.max(0, Number(stock) || 100),
      capacity: Math.max(100, Number(capacity) || 500),
      unit: unit.trim() || "pcs",
      reorderPoint: 120,
      supplier: "Hey Frames Supply",
      unitCost: 12.5,
      tone: inventory.length % 2 === 0 ? "lavender" : "pink",
    };
    setInventory((prev) => [newItem, ...prev]);
    setName("");
    setSku("");
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[30px] font-medium tracking-[-0.03em] text-[#141417] sm:text-[34px] dark:text-white">
            Inventory
          </h1>
          <p className="mt-0.5 text-[13.5px] text-[#8b8b95]">
            Moulding stock, UV glazing sheets, archival matboards, and mounting hardware
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="hf-pill-active inline-flex items-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-medium transition hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          Add Material
        </button>
      </div>

      {/* Category Filter + Alert Pill */}
      <div className="hf-card flex flex-wrap items-center justify-between gap-3 rounded-[26px] p-4">
        <div className="flex flex-wrap items-center gap-1.5 rounded-full bg-[#F4F4F7] p-1 dark:bg-white/[0.06]">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-[12.5px] font-medium transition ${
                category === cat
                  ? "hf-pill-active"
                  : "text-[#4a4a55] hover:text-[#141417] dark:text-zinc-300 dark:hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="inline-flex items-center gap-2 rounded-full bg-[#FFE6EF] px-4 py-2 text-xs font-medium text-[#9f335c] dark:bg-pink-500/20 dark:text-pink-200">
          <AlertTriangle className="h-3.5 w-3.5" />
          {lowStockCount} items below reorder point
        </div>
      </div>

      {/* Inventory Cards with Signature Thick Pastel Progress Bars */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {filtered.map((item) => {
          const pct = Math.min(100, Math.round((item.stock / item.capacity) * 100));
          const isLow = item.stock <= item.reorderPoint;

          return (
            <section key={item.id} className="hf-card rounded-[28px] p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-[11px] font-medium text-[#8b8b95]">{item.sku}</span>
                  <h2 className="mt-0.5 text-[18px] font-medium text-[#141417] dark:text-white">
                    {item.name}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#8b8b95]">
                    {item.category} · {item.supplier} · {currencySymbol}
                    {item.unitCost.toFixed(2)}/{item.unit}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-[11.5px] font-medium ${
                    isLow
                      ? "bg-[#FFE3EE] text-[#a53560] dark:bg-pink-500/20 dark:text-pink-200"
                      : "bg-[#E6E8FF] text-[#4246ac] dark:bg-indigo-500/20 dark:text-indigo-200"
                  }`}
                >
                  {isLow ? "Low Stock" : "Healthy"}
                </span>
              </div>

              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between text-[13px] font-medium">
                  <span className="text-[#52525b] dark:text-zinc-300">
                    {item.stock} / {item.capacity} {item.unit}
                  </span>
                  <span className="tabular-nums text-[#141417] dark:text-white">{pct}%</span>
                </div>

                <div className="h-10 w-full overflow-hidden rounded-[16px] bg-[#F4F4F7] dark:bg-white/[0.06]">
                  <div
                    style={{ width: `${pct}%` }}
                    className={`h-full rounded-[16px] transition-all duration-500 ${
                      isLow || item.tone === "pink"
                        ? "bg-gradient-to-r from-[#FFE0EC] to-[#FFB5CE] dark:from-pink-400/50 dark:to-pink-300/80"
                        : "bg-gradient-to-r from-[#E2E4FF] to-[#BDC1FF] dark:from-indigo-400/50 dark:to-indigo-300/80"
                    }`}
                  />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-[#8b8b95]">
                  Reorder threshold: {item.reorderPoint} {item.unit}
                </span>

                <button
                  type="button"
                  onClick={() => handleRestock(item.id)}
                  className="hf-pill-active inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition"
                >
                  <PackagePlus className="h-3.5 w-3.5" />
                  Restock +100
                </button>
              </div>
            </section>
          );
        })}
      </div>

      {/* Add Material Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-sm">
          <div className="hf-card w-full max-w-md rounded-[28px] p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#141417] dark:text-white">Add Material</h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full p-1.5 text-[#8b8b95] hover:bg-black/5 dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleAddItem} className="space-y-4">
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Material Name (e.g. Maple Gallery Moulding)"
                className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-2.5 text-sm text-[#141417] focus:outline-none dark:bg-white/[0.07] dark:text-white"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  placeholder="SKU (optional)"
                  className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-2.5 text-sm text-[#141417] focus:outline-none dark:bg-white/[0.07] dark:text-white"
                />
                <select
                  value={newCat}
                  onChange={(e) => setNewCat(e.target.value as InventoryItem["category"])}
                  className="w-full rounded-2xl bg-[#F4F4F7] px-3 py-2.5 text-sm text-[#141417] focus:outline-none dark:bg-[#24242e] dark:text-white"
                >
                  <option value="Moulding">Moulding</option>
                  <option value="Glazing">Glazing</option>
                  <option value="Matboard">Matboard</option>
                  <option value="Hardware">Hardware</option>
                </select>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <input
                  type="number"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  placeholder="Stock"
                  className="w-full rounded-2xl bg-[#F4F4F7] px-3 py-2.5 text-sm text-[#141417] focus:outline-none dark:bg-white/[0.07] dark:text-white"
                />
                <input
                  type="number"
                  value={capacity}
                  onChange={(e) => setCapacity(e.target.value)}
                  placeholder="Capacity"
                  className="w-full rounded-2xl bg-[#F4F4F7] px-3 py-2.5 text-sm text-[#141417] focus:outline-none dark:bg-white/[0.07] dark:text-white"
                />
                <input
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  placeholder="Unit"
                  className="w-full rounded-2xl bg-[#F4F4F7] px-3 py-2.5 text-sm text-[#141417] focus:outline-none dark:bg-white/[0.07] dark:text-white"
                />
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
                  Save Material
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

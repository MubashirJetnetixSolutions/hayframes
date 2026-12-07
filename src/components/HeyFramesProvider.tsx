"use client";

import React, { createContext, useContext, useEffect, useState, useSyncExternalStore } from "react";
import {
  Customer,
  FrameOrder,
  INITIAL_BATCHES,
  INITIAL_CUSTOMERS,
  INITIAL_INVENTORY,
  INITIAL_ORDERS,
  INITIAL_USERS,
  InventoryItem,
  ProductionBatch,
  TeamUser,
} from "@/data/heyFramesData";

export interface WorkspaceSettings {
  brandName: string;
  ownerName: string;
  currency: "USD" | "EUR" | "GBP";
  taxRate: number;
  lowStockAlert: boolean;
  batchCompletionAlert: boolean;
  dailyDigest: boolean;
  defaultLeadDays: number;
}

interface HeyFramesContextValue {
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
  orders: FrameOrder[];
  setOrders: React.Dispatch<React.SetStateAction<FrameOrder[]>>;
  customers: Customer[];
  setCustomers: React.Dispatch<React.SetStateAction<Customer[]>>;
  inventory: InventoryItem[];
  setInventory: React.Dispatch<React.SetStateAction<InventoryItem[]>>;
  batches: ProductionBatch[];
  setBatches: React.Dispatch<React.SetStateAction<ProductionBatch[]>>;
  users: TeamUser[];
  setUsers: React.Dispatch<React.SetStateAction<TeamUser[]>>;
  settings: WorkspaceSettings;
  setSettings: React.Dispatch<React.SetStateAction<WorkspaceSettings>>;
}

const HeyFramesContext = createContext<HeyFramesContextValue | null>(null);

const DEFAULT_SETTINGS: WorkspaceSettings = {
  brandName: "Hey Frames",
  ownerName: "Ethan",
  currency: "USD",
  taxRate: 8.5,
  lowStockAlert: true,
  batchCompletionAlert: true,
  dailyDigest: false,
  defaultLeadDays: 7,
};

const themeListeners = new Set<() => void>();

function subscribeTheme(callback: () => void) {
  themeListeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === "hf-theme") callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    themeListeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getThemeSnapshot(): "light" | "dark" {
  const saved = window.localStorage.getItem("hf-theme");
  return saved === "dark" ? "dark" : "light";
}

function getServerThemeSnapshot(): "light" | "dark" {
  return "light";
}

export function HeyFramesProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);
  const [orders, setOrders] = useState<FrameOrder[]>(INITIAL_ORDERS);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [batches, setBatches] = useState<ProductionBatch[]>(INITIAL_BATCHES);
  const [users, setUsers] = useState<TeamUser[]>(INITIAL_USERS);
  const [settings, setSettings] = useState<WorkspaceSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  const setTheme = (next: "light" | "dark") => {
    window.localStorage.setItem("hf-theme", next);
    themeListeners.forEach((cb) => cb());
  };

  return (
    <HeyFramesContext.Provider
      value={{
        theme,
        setTheme,
        orders,
        setOrders,
        customers,
        setCustomers,
        inventory,
        setInventory,
        batches,
        setBatches,
        users,
        setUsers,
        settings,
        setSettings,
      }}
    >
      {children}
    </HeyFramesContext.Provider>
  );
}

export function useHeyFrames() {
  const ctx = useContext(HeyFramesContext);
  if (!ctx) {
    throw new Error("useHeyFrames must be used inside HeyFramesProvider");
  }
  return ctx;
}

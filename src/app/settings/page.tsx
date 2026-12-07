"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  Check,
  Eye,
  EyeOff,
  Lock,
  Moon,
  Sun,
  UploadCloud,
  User,
} from "lucide-react";
import { useHeyFrames } from "@/components/HeyFramesProvider";
import { Avatar } from "@/components/Avatar";

type SettingsTab = "Profile" | "Security";

export default function SettingsPage() {
  const { theme, setTheme, settings, setSettings } = useHeyFrames();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [activeTab, setActiveTab] = useState<SettingsTab>("Profile");
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Profile Tab State
  const [firstName, setFirstName] = useState(settings.ownerName || "Ethan");
  const [lastName, setLastName] = useState("Vance");
  const [email, setEmail] = useState("ethan@heyframes.co");
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [avatarFileName, setAvatarFileName] = useState<string | null>(null);

  // Security Tab State
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const notify = (type: "success" | "error", text: string) => {
    setStatusMessage({ type, text });
    setTimeout(() => setStatusMessage(null), 3000);
  };

  const handleImageSelect = (file?: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatarPreview(reader.result);
        setAvatarFileName(file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setSettings({
      ...settings,
      ownerName: firstName.trim() || "Ethan",
    });
    notify("success", "Profile details saved");
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword.trim() || !newPassword.trim()) {
      notify("error", "Please fill in all password fields");
      return;
    }
    if (newPassword.length < 6) {
      notify("error", "New password must be at least 6 characters");
      return;
    }
    if (newPassword !== confirmPassword) {
      notify("error", "New password and confirm password do not match");
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    notify("success", "Password updated successfully");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[30px] font-medium tracking-[-0.03em] text-[#141417] sm:text-[34px] dark:text-white">
            Settings
          </h1>
          <p className="mt-0.5 text-[13.5px] text-[#8b8b95]">
            Manage your Hey Frames profile, security, and studio appearance
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {statusMessage && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium ${
                statusMessage.type === "success"
                  ? "bg-[#E6E8FF] text-[#4246ac] dark:bg-indigo-500/20 dark:text-indigo-200"
                  : "bg-[#FFE3EE] text-[#DE4342] dark:bg-pink-500/20 dark:text-pink-200"
              }`}
            >
              <Check className="h-3.5 w-3.5" />
              {statusMessage.text}
            </span>
          )}

          {/* 2 Tabs: Profile & Security */}
          <div className="flex items-center rounded-full bg-[#F4F4F7] p-1 dark:bg-white/[0.06]">
            {(["Profile", "Security"] as SettingsTab[]).map((tab) => {
              const active = activeTab === tab;
              const Icon = tab === "Profile" ? User : Lock;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[13px] font-medium transition ${
                    active
                      ? "hf-pill-active"
                      : "text-[#4a4a55] hover:text-[#141417] dark:text-zinc-300 dark:hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Left Main Card: Profile Tab or Security Tab */}
        <section className="hf-card space-y-6 rounded-[28px] p-6 xl:col-span-7">
          {activeTab === "Profile" ? (
            <form onSubmit={handleSaveProfile} className="space-y-6">
              <div className="flex items-center gap-4 border-b border-black/[0.06] pb-5 dark:border-white/10">
                {avatarPreview ? (
                  <Image
                    src={avatarPreview}
                    alt="Profile preview"
                    width={56}
                    height={56}
                    unoptimized
                    className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-white/80 dark:ring-white/15"
                  />
                ) : (
                  <Avatar id="ethan" size={56} />
                )}
                <div>
                  <h2 className="text-lg font-medium text-[#141417] dark:text-white">
                    {firstName || "Ethan"} {lastName}
                  </h2>
                  <p className="text-xs text-[#8b8b95]">{email}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#52525e] dark:text-zinc-300">
                    First Name
                  </label>
                  <input
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First Name"
                    className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-3 text-sm text-[#141417] focus:outline-none focus:ring-2 focus:ring-[#DE4342]/25 dark:bg-white/[0.07] dark:text-white"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#52525e] dark:text-zinc-300">
                    Last Name
                  </label>
                  <input
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last Name"
                    className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-3 text-sm text-[#141417] focus:outline-none focus:ring-2 focus:ring-[#DE4342]/25 dark:bg-white/[0.07] dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#52525e] dark:text-zinc-300">
                  Email
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-3 text-sm text-[#141417] focus:outline-none focus:ring-2 focus:ring-[#DE4342]/25 dark:bg-white/[0.07] dark:text-white"
                />
              </div>

              {/* Image Uploader */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#52525e] dark:text-zinc-300">
                  Profile Image
                </label>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleImageSelect(e.dataTransfer.files?.[0]);
                  }}
                  className="flex cursor-pointer flex-col items-center justify-center rounded-[22px] border border-dashed border-black/15 bg-[#F7F7FA] px-4 py-7 text-center transition hover:border-[#DE4342]/60 hover:bg-[#FFF5F5] dark:border-white/15 dark:bg-white/[0.04] dark:hover:bg-white/[0.07]"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={(e) => handleImageSelect(e.target.files?.[0])}
                  />
                  <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#52525b] shadow-sm dark:bg-white/10 dark:text-zinc-200">
                    {avatarFileName ? (
                      <Check className="h-4 w-4 text-[#DE4342]" />
                    ) : (
                      <UploadCloud className="h-4 w-4" />
                    )}
                  </div>
                  {avatarFileName ? (
                    <p className="text-xs font-medium text-[#141417] dark:text-white">
                      Selected: <span className="text-[#DE4342]">{avatarFileName}</span>
                    </p>
                  ) : (
                    <>
                      <p className="text-xs font-medium text-[#2c2c34] dark:text-zinc-200">
                        <span className="text-[#DE4342]">Click to upload profile photo</span> or drag and
                        drop
                      </p>
                      <p className="mt-1 text-[11px] text-[#8b8b95]">PNG, JPG or WEBP (Max 5MB)</p>
                    </>
                  )}
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                {avatarPreview && (
                  <button
                    type="button"
                    onClick={() => {
                      setAvatarPreview(null);
                      setAvatarFileName(null);
                    }}
                    className="rounded-full bg-[#F4F4F7] px-5 py-3 text-xs font-medium text-[#2c2c34] dark:bg-white/10 dark:text-zinc-200"
                  >
                    Remove Photo
                  </button>
                )}
                <button
                  type="submit"
                  className="hf-pill-active rounded-full px-6 py-3 text-xs font-medium transition"
                >
                  Save Profile
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleUpdatePassword} className="space-y-6">
              <div className="border-b border-black/[0.06] pb-5 dark:border-white/10">
                <h2 className="text-lg font-medium text-[#141417] dark:text-white">
                  Password & Security
                </h2>
                <p className="mt-0.5 text-xs text-[#8b8b95]">
                  Keep your Hey Frames studio account secure with a strong password
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#52525e] dark:text-zinc-300">
                    Current Password
                  </label>
                  <div className="relative flex items-center">
                    <input
                      required
                      type={showCurrent ? "text" : "password"}
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="Enter current password"
                      className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-3 pr-11 text-sm text-[#141417] focus:outline-none focus:ring-2 focus:ring-[#DE4342]/25 dark:bg-white/[0.07] dark:text-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrent((s) => !s)}
                      aria-label="Toggle current password visibility"
                      className="absolute right-3.5 text-[#8b8b95] hover:text-[#141417] dark:hover:text-white"
                    >
                      {showCurrent ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#52525e] dark:text-zinc-300">
                    New Password
                  </label>
                  <div className="relative flex items-center">
                    <input
                      required
                      type={showNew ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter new password"
                      className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-3 pr-11 text-sm text-[#141417] focus:outline-none focus:ring-2 focus:ring-[#DE4342]/25 dark:bg-white/[0.07] dark:text-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNew((s) => !s)}
                      aria-label="Toggle new password visibility"
                      className="absolute right-3.5 text-[#8b8b95] hover:text-[#141417] dark:hover:text-white"
                    >
                      {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#52525e] dark:text-zinc-300">
                    Confirm Password
                  </label>
                  <div className="relative flex items-center">
                    <input
                      required
                      type={showConfirm ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm new password"
                      className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-3 pr-11 text-sm text-[#141417] focus:outline-none focus:ring-2 focus:ring-[#DE4342]/25 dark:bg-white/[0.07] dark:text-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm((s) => !s)}
                      aria-label="Toggle confirm password visibility"
                      className="absolute right-3.5 text-[#8b8b95] hover:text-[#141417] dark:hover:text-white"
                    >
                      {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="hf-pill-active rounded-full px-6 py-3 text-xs font-medium transition"
                >
                  Update Password
                </button>
              </div>
            </form>
          )}
        </section>

        {/* Right: Appearance + Notification Toggles (Preserved Current UI) */}
        <div className="space-y-5 xl:col-span-5">
          <section className="hf-card rounded-[28px] p-6">
            <h2 className="text-lg font-medium text-[#141417] dark:text-white">Appearance</h2>
            <p className="mt-0.5 text-xs text-[#8b8b95]">
              Synced with the sidebar Sun / Moon switcher
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setTheme("light")}
                className={`flex items-center justify-center gap-2 rounded-[20px] py-3.5 text-sm font-medium transition ${
                  theme === "light"
                    ? "hf-pill-active"
                    : "bg-[#F4F4F7] text-[#3a3a42] dark:bg-white/[0.07] dark:text-zinc-300"
                }`}
              >
                <Sun className="h-4 w-4" />
                Light Pastel
              </button>

              <button
                type="button"
                onClick={() => setTheme("dark")}
                className={`flex items-center justify-center gap-2 rounded-[20px] py-3.5 text-sm font-medium transition ${
                  theme === "dark"
                    ? "hf-pill-active"
                    : "bg-[#F4F4F7] text-[#3a3a42] dark:bg-white/[0.07] dark:text-zinc-300"
                }`}
              >
                <Moon className="h-4 w-4" />
                Dark Studio
              </button>
            </div>
          </section>

          <section className="hf-card space-y-4 rounded-[28px] p-6">
            <h2 className="text-lg font-medium text-[#141417] dark:text-white">Alerts & Workflow</h2>

            {[
              {
                key: "lowStockAlert" as const,
                title: "Low Stock Threshold Alerts",
                desc: "Notify when moulding or UV glass drops below reorder level",
              },
              {
                key: "batchCompletionAlert" as const,
                title: "Batch Completion Alerts",
                desc: "Notify when a production batch passes Quality Check",
              },
              {
                key: "dailyDigest" as const,
                title: "Morning Studio Digest",
                desc: "Send daily summary of orders due and maker throughput",
              },
            ].map((item) => {
              const enabled = settings[item.key];
              return (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-4 rounded-[20px] bg-[#F5F5F8] p-4 dark:bg-white/[0.05]"
                >
                  <div>
                    <p className="text-sm font-medium text-[#141417] dark:text-white">{item.title}</p>
                    <p className="mt-0.5 text-xs text-[#8b8b95]">{item.desc}</p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={enabled}
                    onClick={() =>
                      setSettings({ ...settings, [item.key]: !enabled })
                    }
                    className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                      enabled ? "bg-[#DE4342]" : "bg-[#DCDCE3] dark:bg-white/20"
                    }`}
                  >
                    <span
                      className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-transform ${
                        enabled ? "left-6" : "left-1"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </section>
        </div>
      </div>
    </div>
  );
}

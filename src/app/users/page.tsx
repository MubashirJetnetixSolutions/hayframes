"use client";

import React, { useState } from "react";
import { Plus, ShieldCheck, X } from "lucide-react";
import { Avatar } from "@/components/Avatar";
import { useHeyFrames } from "@/components/HeyFramesProvider";
import { TeamUser } from "@/data/heyFramesData";

const ROLES: TeamUser["role"][] = [
  "Operations Lead",
  "Master Framer",
  "Joinery Specialist",
  "QC Inspector",
  "Sales Manager",
];

const STATUS_STYLE: Record<TeamUser["status"], string> = {
  Active: "bg-[#E6E8FF] text-[#4246ac] dark:bg-indigo-500/20 dark:text-indigo-200",
  "On Floor": "bg-[#FFE3EE] text-[#a53560] dark:bg-pink-500/20 dark:text-pink-200",
  Offline: "bg-[#F1F1F5] text-[#6b6b76] dark:bg-white/10 dark:text-zinc-400",
};

const NEXT_USER_STATUS: Record<TeamUser["status"], TeamUser["status"]> = {
  Active: "On Floor",
  "On Floor": "Offline",
  Offline: "Active",
};

export default function UsersPage() {
  const { users, setUsers } = useHeyFrames();
  const [roleFilter, setRoleFilter] = useState<"All" | TeamUser["role"]>("All");
  const [modalOpen, setModalOpen] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<TeamUser["role"]>("Master Framer");
  const [department, setDepartment] = useState("Custom Framing");

  const filtered = users.filter((u) => roleFilter === "All" || u.role === roleFilter);

  const handleToggleStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: NEXT_USER_STATUS[u.status] } : u))
    );
  };

  const handleInviteUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const newUser: TeamUser = {
      id: `USR-0${users.length + 1}`,
      name: name.trim(),
      email: email.trim() || "team@heyframes.co",
      role,
      department,
      score: 74,
      ordersHandled: 24,
      status: "Active",
      avatarId: "marcus",
    };
    setUsers((prev) => [...prev, newUser]);
    setName("");
    setEmail("");
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[30px] font-medium tracking-[-0.03em] text-[#141417] sm:text-[34px] dark:text-white">
            Users
          </h1>
          <p className="mt-0.5 text-[13.5px] text-[#8b8b95]">
            Studio makers, quality inspectors, and role permissions across Hey Frames
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="hf-pill-active inline-flex items-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-medium transition hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          Invite User
        </button>
      </div>

      {/* Role Filter Pills */}
      <div className="hf-card flex flex-wrap items-center justify-between gap-3 rounded-[26px] p-4">
        <div className="flex flex-wrap items-center gap-1.5 rounded-full bg-[#F4F4F7] p-1 dark:bg-white/[0.06]">
          {(["All", ...ROLES] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRoleFilter(r)}
              className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition ${
                roleFilter === r
                  ? "hf-pill-active"
                  : "text-[#4a4a55] hover:text-[#141417] dark:text-zinc-300 dark:hover:text-white"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9EBFF] px-3.5 py-1.5 text-xs font-medium text-[#4348b0] dark:bg-indigo-500/20 dark:text-indigo-200">
          <ShieldCheck className="h-3.5 w-3.5" />
          {users.length} Studio Members
        </span>
      </div>

      {/* Team Directory Grid (Styled after Friends Score Card) */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((user) => (
          <section key={user.id} className="hf-card flex flex-col justify-between rounded-[28px] p-6">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <Avatar id={user.avatarId} size={48} />
                  <div>
                    <h2 className="text-[16.5px] font-medium text-[#141417] dark:text-white">
                      {user.name}
                    </h2>
                    <p className="text-xs text-[#8b8b95]">{user.email}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleStatus(user.id)}
                  title="Click to cycle availability status"
                  className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                    STATUS_STYLE[user.status]
                  }`}
                >
                  {user.status}
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-[#63636e] dark:text-zinc-300">
                <span className="font-medium text-[#141417] dark:text-white">{user.role}</span>
                <span>{user.department}</span>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3.5 rounded-[20px] bg-[#F5F5F8] p-4 dark:bg-white/[0.05]">
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between text-xs font-medium text-[#63636e] dark:text-zinc-300">
                  <span>Weekly Score</span>
                  <span>{user.ordersHandled} orders</span>
                </div>
                <div className="mt-2 h-[5px] w-full overflow-hidden rounded-full bg-[#E3E3EA] dark:bg-white/10">
                  <div
                    style={{ width: `${user.score}%` }}
                    className="h-full rounded-full bg-[#111114] transition-all duration-500 dark:bg-white"
                  />
                </div>
              </div>
              <span className="text-[24px] font-normal tabular-nums tracking-tight text-[#141417] dark:text-white">
                {user.score}%
              </span>
            </div>
          </section>
        ))}
      </div>

      {/* Invite User Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-sm">
          <div className="hf-card w-full max-w-md rounded-[28px] p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#141417] dark:text-white">Invite Team Member</h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full p-1.5 text-[#8b8b95] hover:bg-black/5 dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleInviteUser} className="space-y-4">
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-2.5 text-sm text-[#141417] focus:outline-none dark:bg-white/[0.07] dark:text-white"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work Email"
                className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-2.5 text-sm text-[#141417] focus:outline-none dark:bg-white/[0.07] dark:text-white"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as TeamUser["role"])}
                  className="w-full rounded-2xl bg-[#F4F4F7] px-3 py-2.5 text-sm text-[#141417] focus:outline-none dark:bg-[#24242e] dark:text-white"
                >
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                <input
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="Department"
                  className="w-full rounded-2xl bg-[#F4F4F7] px-4 py-2.5 text-sm text-[#141417] focus:outline-none dark:bg-white/[0.07] dark:text-white"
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
                  Send Invite
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

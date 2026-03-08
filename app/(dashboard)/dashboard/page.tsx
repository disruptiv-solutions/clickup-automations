"use client";

import { useState } from "react";
import { RunsTable } from "@/components/RunsTable";

const STATUS_OPTIONS = [
  { value: "all", label: "All" },
  { value: "success", label: "Success" },
  { value: "failed", label: "Failed" },
  { value: "running", label: "Running" },
] as const;

const NAME_OPTIONS = [
  { value: "", label: "All jobs" },
  { value: "weekly-inbox", label: "Weekly Inbox" },
  { value: "heartbeat", label: "Heartbeat" },
  { value: "drive-to-clickup", label: "Drive → ClickUp" },
];

export default function DashboardPage() {
  const [statusFilter, setStatusFilter] = useState<
    "all" | "success" | "failed" | "running"
  >("all");
  const [nameFilter, setNameFilter] = useState("");

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          Automation Runs
        </h2>
        <div className="flex flex-wrap gap-3">
          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(
                e.target.value as "all" | "success" | "failed" | "running"
              )
            }
            className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            aria-label="Filter by status"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <select
            value={nameFilter}
            onChange={(e) => setNameFilter(e.target.value)}
            className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            aria-label="Filter by automation name"
          >
            {NAME_OPTIONS.map((opt) => (
              <option key={opt.value || "all"} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <RunsTable
        statusFilter={statusFilter}
        nameFilter={nameFilter || undefined}
      />
    </div>
  );
}

"use client";

import type { AutomationRunStatus } from "@/lib/cron-logger";

interface RunStatusBadgeProps {
  status: AutomationRunStatus;
}

const statusStyles: Record<AutomationRunStatus, string> = {
  success: "bg-green-100 text-green-800",
  failed: "bg-red-100 text-red-800",
  running: "bg-blue-100 text-blue-800",
};

export const RunStatusBadge = ({ status }: RunStatusBadgeProps) => {
  return (
    <span
      className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
};

"use client";

import { useState, useEffect } from "react";
import {
  collection,
  query,
  orderBy,
  limit,
  onSnapshot,
} from "firebase/firestore";
import { getFirestoreInstance } from "@/lib/firebase";
import { RunStatusBadge } from "./RunStatusBadge";
import type { AutomationRunDoc } from "@/lib/types";

const formatDate = (timestamp: { toDate: () => Date }) => {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(timestamp.toDate());
};

const formatDuration = (
  startedAt: { toDate: () => Date },
  completedAt?: { toDate: () => Date }
) => {
  if (!completedAt) return "—";
  const start = startedAt.toDate();
  const end = completedAt.toDate();
  const ms = end.getTime() - start.getTime();
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
};

interface RunsTableProps {
  statusFilter?: "running" | "success" | "failed" | "all";
  nameFilter?: string;
}

export const RunsTable = ({
  statusFilter = "all",
  nameFilter = "",
}: RunsTableProps) => {
  const [runs, setRuns] = useState<AutomationRunDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const db = getFirestoreInstance();
    if (!db) {
      setLoading(false);
      setError("Firebase not initialized");
      return;
    }

    const q = query(
      collection(db, "automation_runs"),
      orderBy("startedAt", "desc"),
      limit(100)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        let docs: AutomationRunDoc[] = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as AutomationRunDoc[];
        if (statusFilter !== "all") {
          docs = docs.filter((d) => d.status === statusFilter);
        }
        if (nameFilter) {
          docs = docs.filter((d) => d.name === nameFilter);
        }
        setRuns(docs);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [statusFilter, nameFilter]);

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <p className="text-gray-500">Loading runs...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg bg-red-50 p-4 text-red-700" role="alert">
        {error}
      </div>
    );
  }

  if (runs.length === 0) {
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-8 text-center text-gray-500">
        No runs found. Cron jobs will appear here once they execute.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500"
            >
              Name
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500"
            >
              Status
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500"
            >
              Started
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500"
            >
              Duration
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500"
            >
              Error
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {runs.map((run) => (
            <tr key={run.id} className="hover:bg-gray-50">
              <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                {run.name}
              </td>
              <td className="whitespace-nowrap px-6 py-4 text-sm">
                <RunStatusBadge status={run.status} />
              </td>
              <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                {formatDate(run.startedAt)}
              </td>
              <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                {formatDuration(run.startedAt, run.completedAt)}
              </td>
              <td className="max-w-xs truncate px-6 py-4 text-sm text-red-600">
                {run.error ?? "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

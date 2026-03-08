import type { Timestamp } from "firebase/firestore";

export interface AutomationRunDoc {
  id: string;
  name: string;
  status: "running" | "success" | "failed";
  startedAt: Timestamp;
  completedAt?: Timestamp;
  error?: string;
  metadata?: Record<string, unknown>;
}

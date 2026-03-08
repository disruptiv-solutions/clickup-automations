import { getAdminFirestore } from "./firebase-admin";
import { Timestamp } from "firebase-admin/firestore";

export type AutomationRunStatus = "running" | "success" | "failed";

export interface AutomationRun {
  id: string;
  name: string;
  status: AutomationRunStatus;
  startedAt: Timestamp;
  completedAt?: Timestamp;
  error?: string;
  metadata?: Record<string, unknown>;
}

const COLLECTION = "automation_runs";

export const startRun = async (name: string): Promise<string> => {
  const db = getAdminFirestore();
  const docRef = db.collection(COLLECTION).doc();
  await docRef.set({
    name,
    status: "running",
    startedAt: Timestamp.now(),
  });
  return docRef.id;
};

export const completeRun = async (
  runId: string,
  metadata?: Record<string, unknown>
): Promise<void> => {
  const db = getAdminFirestore();
  const docRef = db.collection(COLLECTION).doc(runId);
  await docRef.update({
    status: "success",
    completedAt: Timestamp.now(),
    ...(metadata && { metadata }),
  });
};

export const failRun = async (
  runId: string,
  error: string,
  metadata?: Record<string, unknown>
): Promise<void> => {
  const db = getAdminFirestore();
  const docRef = db.collection(COLLECTION).doc(runId);
  await docRef.update({
    status: "failed",
    completedAt: Timestamp.now(),
    error,
    ...(metadata && { metadata }),
  });
};

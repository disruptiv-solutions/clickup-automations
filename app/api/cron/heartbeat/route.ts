import { NextRequest, NextResponse } from "next/server";
import { verifyCronAuth } from "@/lib/cron-auth";
import { startRun, completeRun, failRun } from "@/lib/cron-logger";

const JOB_NAME = "heartbeat";

export const dynamic = "force-dynamic";
export const maxDuration = 10;

export async function GET(request: NextRequest) {
  if (!verifyCronAuth(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let runId: string;

  try {
    runId = await startRun(JOB_NAME);
  } catch (err) {
    console.error("Failed to start run:", err);
    return NextResponse.json(
      { error: "Failed to start run" },
      { status: 500 }
    );
  }

  try {
    await completeRun(runId, { message: "Heartbeat check completed" });
    return NextResponse.json({ success: true, runId });
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "Unknown error";
    await failRun(runId, errorMessage);
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

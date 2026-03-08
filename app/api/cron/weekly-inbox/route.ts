import { NextRequest, NextResponse } from "next/server";
import { verifyCronAuth } from "@/lib/cron-auth";
import { startRun, completeRun, failRun } from "@/lib/cron-logger";

const JOB_NAME = "weekly-inbox";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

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
    // TODO: Implement actual weekly inbox reminder logic (e.g. send email/Slack)
    // For now, this is a placeholder that logs successfully
    await completeRun(runId, { message: "Weekly inbox reminder completed" });
    return NextResponse.json({ success: true, runId });
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "Unknown error";
    await failRun(runId, errorMessage);
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

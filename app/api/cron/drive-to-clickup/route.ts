import { NextRequest, NextResponse } from "next/server";
import { verifyCronAuth } from "@/lib/cron-auth";
import { startRun, completeRun, failRun } from "@/lib/cron-logger";
import { listFilesInFolder } from "@/lib/drive-client";
import { createTask } from "@/lib/clickup-client";
import { getAdminFirestore } from "@/lib/firebase-admin";
import { Timestamp } from "firebase-admin/firestore";

const JOB_NAME = "drive-to-clickup";
const PROCESSED_COLLECTION = "processed_drive_files";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET(request: NextRequest) {
  if (!verifyCronAuth(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID;
  const listId = process.env.CLICKUP_LIST_ID;

  if (!folderId || !listId) {
    return NextResponse.json(
      {
        error:
          "GOOGLE_DRIVE_FOLDER_ID and CLICKUP_LIST_ID must be set",
      },
      { status: 400 }
    );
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
    const db = getAdminFirestore();

    const files = await listFilesInFolder(folderId);
    const processedSnapshot = await db
      .collection(PROCESSED_COLLECTION)
      .get();
    const processedIds = new Set(
      processedSnapshot.docs.map((d) => d.data().driveFileId as string)
    );

    const newFiles = files.filter((f) => !processedIds.has(f.id));
    let created = 0;

    for (const file of newFiles) {
      try {
        const task = await createTask(listId, {
          name: file.name,
          description: file.webViewLink
            ? `Drive file: ${file.webViewLink}`
            : `Drive file ID: ${file.id}`,
        });

        await db.collection(PROCESSED_COLLECTION).add({
          driveFileId: file.id,
          clickUpTaskId: task.id,
          processedAt: Timestamp.now(),
        });
        created++;
      } catch (fileErr) {
        console.error(`Failed to create task for ${file.name}:`, fileErr);
      }
    }

    await completeRun(runId, {
      filesFound: files.length,
      newFiles: newFiles.length,
      tasksCreated: created,
    });

    return NextResponse.json({
      success: true,
      runId,
      filesFound: files.length,
      newFiles: newFiles.length,
      tasksCreated: created,
    });
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "Unknown error";
    await failRun(runId, errorMessage);
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

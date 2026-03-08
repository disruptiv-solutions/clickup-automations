import { google } from "googleapis";

export interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  webViewLink?: string;
  createdTime: string;
}

const getDriveClient = () => {
  const serviceAccountJson = process.env.GOOGLE_SERVICE_ACCOUNT;
  if (!serviceAccountJson) {
    throw new Error("GOOGLE_SERVICE_ACCOUNT environment variable is not set");
  }
  const serviceAccount = JSON.parse(serviceAccountJson);
  const auth = new google.auth.GoogleAuth({
    credentials: serviceAccount,
    scopes: ["https://www.googleapis.com/auth/drive.readonly"],
  });
  return google.drive({ version: "v3", auth });
};

export const listFilesInFolder = async (
  folderId: string,
  pageSize = 100
): Promise<DriveFile[]> => {
  const drive = getDriveClient();

  const res = await drive.files.list({
    q: `'${folderId}' in parents and trashed = false`,
    fields: "files(id, name, mimeType, webViewLink, createdTime)",
    orderBy: "createdTime desc",
    pageSize,
  });

  const files = (res.data.files ?? []) as DriveFile[];
  return files;
};

import { NextRequest } from "next/server";

export const verifyCronAuth = (request: NextRequest): boolean => {
  const authHeader = request.headers.get("authorization");
  const expected = `Bearer ${process.env.CRON_SECRET}`;
  return !!process.env.CRON_SECRET && authHeader === expected;
};

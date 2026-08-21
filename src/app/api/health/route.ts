import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    status: "ok",
    service: "cloudways-next-template",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
}

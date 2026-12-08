import { NextResponse, connection } from "next/server";
import { getConfiguredApiKey } from "@/lib/geminiClient";

export async function GET() {
  await connection();
  const apiKeyConfigured = Boolean(getConfiguredApiKey());
  return NextResponse.json({
    status: "ok",
    apiKeyConfigured,
    model: "gemini-3.5-flash-lite",
  });
}

import { NextResponse } from "next/server";
import { getRepository } from "@/lib/repo.provider";
import { seedDb } from "@/lib/seed";
import { getAuthContextFromRequest } from "@/lib/auth";

export async function POST(req: Request) {
  const auth = getAuthContextFromRequest(req);
  if (auth.role !== "SYSTEM" && auth.role !== "DEV" && auth.role !== "SWAT") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  if ((process.env.REPO_PROVIDER || "local").toLowerCase() === "dynamo") {
    return NextResponse.json(
      { ok: false, message: "Seed not supported when REPO_PROVIDER=dynamo" },
      { status: 400 }
    );
  }

  const repository = getRepository();
  await repository.replaceDb(seedDb);
  return NextResponse.json({ ok: true, counts: { requests: seedDb.requests.length } });
}

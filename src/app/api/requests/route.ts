import { NextResponse } from "next/server";
import { getRepository } from "@/lib/repo.provider";
import type { RequestFilters } from "@/lib/repo";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const filters: RequestFilters = {
    agentZOnly: searchParams.get("agentZOnly") === "true",
    needsAction: searchParams.get("needsAction") === "true",
    verificationPassed: searchParams.get("verificationPassed") === "true",
    riskLevel: (searchParams.get("riskLevel") as RequestFilters["riskLevel"]) || undefined,
    sort: (searchParams.get("sort") as RequestFilters["sort"]) || "newest"
  };

  const repository = getRepository();
  const requests = await repository.getAllRequests(filters);
  return NextResponse.json({ requests });
}

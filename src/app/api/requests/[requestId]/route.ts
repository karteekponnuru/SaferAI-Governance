import { NextResponse } from "next/server";
import { getRepository } from "@/lib/repo.provider";

export async function GET(_: Request, context: { params: { requestId: string } }) {
  const { requestId } = context.params;
  const repository = getRepository();
  const request = await repository.getRequestById(requestId);

  if (!request) {
    return NextResponse.json({ error: "Request not found" }, { status: 404 });
  }

  const auditEvents = await repository.getAuditEvents(requestId);
  const latestSubmission = await repository.getLatestSubmission(requestId);

  return NextResponse.json({ request, auditEvents, latestSubmission });
}

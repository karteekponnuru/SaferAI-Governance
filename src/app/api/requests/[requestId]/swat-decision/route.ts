import { NextResponse } from "next/server";
import { getRepository } from "@/lib/repo.provider";
import { getAuthContextFromRequest, requireRole } from "@/lib/auth";
import { nowIso } from "@/lib/id";
import { appendAudit } from "@/lib/audit";

const decisionToStatus = {
  APPROVE: "SWAT_FINAL_APPROVED",
  NEEDS_WORK: "SWAT_FINAL_NEEDS_WORK",
  REJECT: "SWAT_FINAL_REJECTED"
} as const;

export async function POST(req: Request, context: { params: { requestId: string } }) {
  const auth = getAuthContextFromRequest(req);
  try {
    requireRole(auth.role, ["SWAT"]);
  } catch (error) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = (await req.json()) as { decision: keyof typeof decisionToStatus; notes?: string };
  const decision = body.decision;
  const notes = (body.notes || "").trim();

  if (!decision || !(decision in decisionToStatus)) {
    return NextResponse.json({ error: "Invalid decision" }, { status: 400 });
  }

  if ((decision === "NEEDS_WORK" || decision === "REJECT") && !notes) {
    return NextResponse.json({ error: "Notes required for needs work or reject" }, { status: 400 });
  }

  const repository = getRepository();
  const request = await repository.getRequestById(context.params.requestId);
  if (!request) {
    return NextResponse.json({ error: "Request not found" }, { status: 404 });
  }

  const fromStatus = request.status;
  const toStatus = decisionToStatus[decision];

  const updated = {
    ...request,
    status: toStatus,
    updatedAt: nowIso(),
    swatDecision: {
      decision,
      notes: notes || undefined,
      decidedBy: auth.email,
      decidedAt: nowIso()
    }
  };

  await repository.updateRequest(updated);
  await appendAudit(request.requestId, "FINAL_DECISION", fromStatus, toStatus, auth.role, auth.email, {
    decision,
    notes
  });

  return NextResponse.json({ request: updated });
}

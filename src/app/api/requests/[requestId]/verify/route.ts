import { NextResponse } from "next/server";
import { getRepository } from "@/lib/repo.provider";
import { getAuthContextFromRequest, requireRole } from "@/lib/auth";
import { nowIso } from "@/lib/id";
import { runVerification } from "@/lib/verification";
import { appendAudit } from "@/lib/audit";

export async function POST(req: Request, context: { params: { requestId: string } }) {
  const auth = getAuthContextFromRequest(req);
  try {
    requireRole(auth.role, ["DEV"]);
  } catch (error) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = (await req.json()) as { submissionId: string };
  if (!body.submissionId) {
    return NextResponse.json({ error: "submissionId required" }, { status: 400 });
  }

  const repository = getRepository();
  const request = await repository.getRequestById(context.params.requestId);
  if (!request) {
    return NextResponse.json({ error: "Request not found" }, { status: 404 });
  }

  const db = await repository.getDb();
  const submission = db.submissions.find((s) => s.submissionId === body.submissionId);
  if (!submission) {
    return NextResponse.json({ error: "Submission not found" }, { status: 404 });
  }

  const result = runVerification(request.requiredFixes, submission);

  submission.verificationResult = {
    verdict: result.verdict,
    missingFixIds: result.missingFixIds,
    notes: result.notes
  };

  const updatedDb = {
    ...db,
    submissions: db.submissions.map((s) => (s.submissionId === submission.submissionId ? submission : s))
  };

  await repository.replaceDb(updatedDb);

  const toStatus = result.verdict === "PASS" ? "VERIFICATION_PASSED" : "VERIFICATION_FAILED";
  const updatedRequest = {
    ...request,
    status: toStatus,
    updatedAt: nowIso(),
    verification: {
      latestVerdict: result.verdict,
      missingFixIds: result.missingFixIds,
      notes: result.notes
    }
  };

  await repository.updateRequest(updatedRequest);
  await appendAudit(request.requestId, "VERIFICATION_RUN", request.status, toStatus, auth.role, auth.email, {
    submissionId: submission.submissionId,
    verdict: result.verdict,
    verificationMode: process.env.VERIFICATION_MODE || "stub"
  });

  return NextResponse.json({ result, request: updatedRequest, submission });
}

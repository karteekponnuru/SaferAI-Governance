import { NextResponse } from "next/server";
import { getRepository } from "@/lib/repo.provider";
import { getAuthContextFromRequest, requireRole } from "@/lib/auth";
import { makeId, nowIso } from "@/lib/id";
import { appendAudit } from "@/lib/audit";
import type { Submission } from "@/lib/types";

export async function POST(req: Request, context: { params: { requestId: string } }) {
  const auth = getAuthContextFromRequest(req);
  try {
    requireRole(auth.role, ["DEV"]);
  } catch (error) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = (await req.json()) as { updatedPromptText?: string; updatedCodeZipS3Uri?: string };
  const repository = getRepository();
  const request = await repository.getRequestById(context.params.requestId);
  if (!request) {
    return NextResponse.json({ error: "Request not found" }, { status: 404 });
  }

  const submissionId = makeId("SUB");
  const promptUri = body.updatedPromptText
    ? `s3://saferai/${request.requestId}/submissions/${submissionId}/prompt.txt`
    : undefined;

  const submission: Submission = {
    submissionId,
    requestId: request.requestId,
    submittedBy: auth.email,
    submittedAt: nowIso(),
    updatedPromptText: body.updatedPromptText,
    updatedPromptS3Uri: promptUri,
    updatedCodeZipS3Uri: body.updatedCodeZipS3Uri,
    contentHashes: {}
  };

  await repository.createSubmission(submission);

  const updatedRequest = {
    ...request,
    status: "CHANGES_SUBMITTED" as const,
    updatedAt: nowIso(),
    s3Uris: {
      ...request.s3Uris,
      latestSubmissionPrompt: promptUri ?? request.s3Uris.latestSubmissionPrompt,
      latestSubmissionCodeZip: body.updatedCodeZipS3Uri || request.s3Uris.latestSubmissionCodeZip
    }
  };

  await repository.updateRequest(updatedRequest);

  await appendAudit(request.requestId, "CHANGES_SUBMITTED", request.status, "CHANGES_SUBMITTED", auth.role, auth.email, {
    submissionId
  });

  return NextResponse.json({ submission, request: updatedRequest });
}

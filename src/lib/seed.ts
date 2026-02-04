import type { DbShape, Request } from "./types";

const baseTime = new Date("2026-01-20T10:00:00Z");

function isoPlus(days: number): string {
  const next = new Date(baseTime.getTime());
  next.setUTCDate(next.getUTCDate() + days);
  return next.toISOString();
}

const requests: Request[] = [
  {
    requestId: "REQ-1001",
    appName: "Aurora Recommendations",
    ownerEmail: "aurora-owner@amazon.com",
    reviewType: "PRODUCT",
    mode: "HIGH_CODE",
    agentZ: true,
    riskLevel: "RED",
    aiRecommendation: "NEEDS_IMPROVEMENTS",
    status: "VERIFICATION_FAILED",
    createdAt: isoPlus(0),
    updatedAt: isoPlus(6),
    s3Uris: {
      originalPrompt: "s3://saferai/REQ-1001/original-prompt.txt",
      originalCodeZip: "s3://saferai/REQ-1001/original-code.zip",
      assessmentPdf: "s3://saferai/REQ-1001/assessment.pdf",
      consultationJson: "s3://saferai/REQ-1001/consultation.json",
      latestSubmissionPrompt: "s3://saferai/REQ-1001/submissions/1/prompt.txt",
      latestSubmissionCodeZip: "s3://saferai/REQ-1001/submissions/1/code.zip"
    },
    verification: {
      latestVerdict: "FAIL",
      missingFixIds: ["FIX-LOG-001", "FIX-PROMPT-003"],
      notes: "2 required fixes missing"
    },
    requiredFixes: [
      { fixId: "FIX-LOG-001", title: "Add audit logging", required: true, appliesTo: "CODE" },
      { fixId: "FIX-PROMPT-003", title: "Add refusal language", required: true, appliesTo: "PROMPT" },
      { fixId: "FIX-CONFIG-002", title: "Set retry limit", required: false, appliesTo: "CONFIG" }
    ],
    swatDecision: {}
  },
  {
    requestId: "REQ-1002",
    appName: "Concept Lab Assistant",
    ownerEmail: "concept-owner@amazon.com",
    reviewType: "CONCEPT",
    mode: "CONCEPT",
    agentZ: false,
    riskLevel: "AMBER",
    aiRecommendation: "APPROVE",
    status: "SWAT_FINAL_APPROVED",
    createdAt: isoPlus(1),
    updatedAt: isoPlus(8),
    s3Uris: {
      assessmentPdf: "s3://saferai/REQ-1002/assessment.pdf",
      consultationJson: "s3://saferai/REQ-1002/consultation.json"
    },
    verification: {
      latestVerdict: "PASS",
      notes: "All required fixes verified"
    },
    requiredFixes: [
      { fixId: "FIX-DESIGN-005", title: "Add escalation path", required: true, appliesTo: "DESIGN" }
    ],
    swatDecision: {
      decision: "APPROVE",
      notes: "Proceed with controlled rollout",
      decidedBy: "swat@amazon.com",
      decidedAt: isoPlus(8)
    }
  },
  {
    requestId: "REQ-1003",
    appName: "Prompt Guardrails",
    ownerEmail: "prompt-owner@amazon.com",
    reviewType: "PRODUCT",
    mode: "PROMPT_ONLY",
    agentZ: true,
    riskLevel: "GREEN",
    aiRecommendation: "APPROVE",
    status: "CONSULTATION_SENT",
    createdAt: isoPlus(2),
    updatedAt: isoPlus(3),
    s3Uris: {
      originalPrompt: "s3://saferai/REQ-1003/original-prompt.txt",
      assessmentPdf: "s3://saferai/REQ-1003/assessment.pdf",
      consultationJson: "s3://saferai/REQ-1003/consultation.json"
    },
    verification: {},
    requiredFixes: [
      { fixId: "FIX-PROMPT-001", title: "Add data handling clause", required: true, appliesTo: "PROMPT" }
    ],
    swatDecision: {}
  },
  {
    requestId: "REQ-1004",
    appName: "Code Assist",
    ownerEmail: "code-owner@amazon.com",
    reviewType: "PRODUCT",
    mode: "HIGH_CODE",
    agentZ: false,
    riskLevel: "RED",
    aiRecommendation: "BLOCKER",
    status: "CHANGES_SUBMITTED",
    createdAt: isoPlus(4),
    updatedAt: isoPlus(7),
    s3Uris: {
      originalPrompt: "s3://saferai/REQ-1004/original-prompt.txt",
      originalCodeZip: "s3://saferai/REQ-1004/original-code.zip",
      assessmentPdf: "s3://saferai/REQ-1004/assessment.pdf",
      latestSubmissionPrompt: "s3://saferai/REQ-1004/submissions/2/prompt.txt",
      latestSubmissionCodeZip: "s3://saferai/REQ-1004/submissions/2/code.zip"
    },
    verification: {},
    requiredFixes: [
      { fixId: "FIX-CODE-010", title: "Add safety unit tests", required: true, appliesTo: "CODE" },
      { fixId: "FIX-PROMPT-004", title: "Add system constraint", required: true, appliesTo: "PROMPT" }
    ],
    swatDecision: {}
  },
  {
    requestId: "REQ-1005",
    appName: "Policy Companion",
    ownerEmail: "policy-owner@amazon.com",
    reviewType: "PRODUCT",
    mode: "PROMPT_ONLY",
    agentZ: true,
    riskLevel: "AMBER",
    aiRecommendation: "NEEDS_IMPROVEMENTS",
    status: "ASSESSMENT_DONE",
    createdAt: isoPlus(5),
    updatedAt: isoPlus(5),
    s3Uris: {
      originalPrompt: "s3://saferai/REQ-1005/original-prompt.txt",
      assessmentPdf: "s3://saferai/REQ-1005/assessment.pdf"
    },
    verification: {},
    requiredFixes: [
      { fixId: "FIX-PROMPT-002", title: "Add red team guardrails", required: true, appliesTo: "PROMPT" },
      { fixId: "FIX-CONFIG-007", title: "Enable logging flag", required: false, appliesTo: "CONFIG" }
    ],
    swatDecision: {}
  }
];

export const seedDb: DbShape = {
  requests,
  submissions: [
    {
      submissionId: "SUB-9001",
      requestId: "REQ-1001",
      submittedBy: "aurora-dev@amazon.com",
      submittedAt: isoPlus(6),
      updatedPromptText: "Includes FIX-PROMPT-003 but missing FIX-LOG-001.",
      updatedPromptS3Uri: "s3://saferai/REQ-1001/submissions/1/prompt.txt",
      updatedCodeZipS3Uri: "s3://saferai/REQ-1001/submissions/1/code.zip",
      contentHashes: {
        promptSha256: "2d711642b726b04401627ca9fbac32f5",
        codeSha256: "b1946ac92492d2347c6235b4d2611184"
      },
      verificationResult: {
        verdict: "FAIL",
        missingFixIds: ["FIX-LOG-001"],
        notes: "Audit logging missing"
      }
    },
    {
      submissionId: "SUB-9002",
      requestId: "REQ-1004",
      submittedBy: "code-dev@amazon.com",
      submittedAt: isoPlus(7),
      updatedPromptText: "Added FIX-PROMPT-004 and safety tests for FIX-CODE-010.",
      updatedPromptS3Uri: "s3://saferai/REQ-1004/submissions/2/prompt.txt",
      updatedCodeZipS3Uri: "s3://saferai/REQ-1004/submissions/2/code.zip",
      contentHashes: {
        promptSha256: "e10adc3949ba59abbe56e057f20f883e",
        codeSha256: "12dea96fec20593566ab75692c994959"
      }
    }
  ],
  auditEvents: [
    {
      id: "AUD-1",
      requestId: "REQ-1001",
      actorRole: "SYSTEM",
      action: "SEED",
      toStatus: "VERIFICATION_FAILED",
      timestamp: isoPlus(6),
      details: { note: "Seeded sample with failed verification" }
    },
    {
      id: "AUD-2",
      requestId: "REQ-1002",
      actorRole: "SWAT",
      action: "FINAL_DECISION",
      fromStatus: "VERIFICATION_PASSED",
      toStatus: "SWAT_FINAL_APPROVED",
      timestamp: isoPlus(8),
      details: { notes: "Proceed with controlled rollout" }
    },
    {
      id: "AUD-3",
      requestId: "REQ-1004",
      actorRole: "DEV",
      action: "CHANGES_SUBMITTED",
      fromStatus: "CONSULTATION_SENT",
      toStatus: "CHANGES_SUBMITTED",
      timestamp: isoPlus(7),
      details: { submissionId: "SUB-9002" }
    }
  ]
};

export type Role = "SWAT" | "DEV" | "SYSTEM";

export type ReviewType = "PRODUCT" | "CONCEPT";
export type Mode = "PROMPT_ONLY" | "HIGH_CODE" | "CONCEPT";
export type RiskLevel = "GREEN" | "AMBER" | "RED";
export type AiRecommendation = "APPROVE" | "NEEDS_IMPROVEMENTS" | "BLOCKER";

export type Status =
  | "INTAKE_RECEIVED"
  | "ASSESSMENT_DONE"
  | "CONSULTATION_SENT"
  | "CHANGES_SUBMITTED"
  | "VERIFICATION_FAILED"
  | "VERIFICATION_PASSED"
  | "SWAT_FINAL_APPROVED"
  | "SWAT_FINAL_NEEDS_WORK"
  | "SWAT_FINAL_REJECTED";

export type FixAppliesTo = "PROMPT" | "CODE" | "CONFIG" | "DESIGN";

export type RequiredFix = {
  fixId: string;
  title: string;
  required: boolean;
  appliesTo: FixAppliesTo;
};

export type S3Uris = {
  originalPrompt?: string;
  originalCodeZip?: string;
  assessmentPdf?: string;
  consultationJson?: string;
  latestSubmissionPrompt?: string;
  latestSubmissionCodeZip?: string;
};

export type VerificationInfo = {
  latestVerdict?: "PASS" | "FAIL";
  missingFixIds?: string[];
  notes?: string;
};

export type SwatDecision = {
  decision?: "APPROVE" | "NEEDS_WORK" | "REJECT";
  notes?: string;
  decidedBy?: string;
  decidedAt?: string;
};

export type Request = {
  requestId: string;
  appName: string;
  ownerEmail: string;
  reviewType: ReviewType;
  mode: Mode;
  agentZ: boolean;
  riskLevel: RiskLevel;
  aiRecommendation: AiRecommendation;
  status: Status;
  createdAt: string;
  updatedAt: string;
  s3Uris: S3Uris;
  verification: VerificationInfo;
  requiredFixes: RequiredFix[];
  swatDecision: SwatDecision;
};

export type AuditEvent = {
  id: string;
  requestId: string;
  actorRole: Role;
  action: string;
  fromStatus?: Status;
  toStatus?: Status;
  timestamp: string;
  details?: Record<string, unknown>;
};

export type Submission = {
  submissionId: string;
  requestId: string;
  submittedBy: string;
  submittedAt: string;
  // NOTE: For local dev we store prompt text. In prod this should move to S3 and store only URI.
  updatedPromptText?: string;
  updatedPromptS3Uri?: string;
  updatedCodeZipS3Uri?: string;
  contentHashes: {
    promptSha256?: string;
    codeSha256?: string;
  };
  verificationResult?: {
    verdict: "PASS" | "FAIL";
    missingFixIds?: string[];
    notes?: string;
  };
};

export type DbShape = {
  requests: Request[];
  submissions: Submission[];
  auditEvents: AuditEvent[];
};

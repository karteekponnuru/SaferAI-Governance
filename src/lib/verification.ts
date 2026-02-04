import type { RequiredFix, Submission } from "./types";

const fixPhraseMap: Record<string, string> = {
  "FIX-LOG-001": "audit logging",
  "FIX-PROMPT-001": "data handling clause",
  "FIX-PROMPT-002": "red team guardrails",
  "FIX-PROMPT-003": "refusal language",
  "FIX-PROMPT-004": "system constraint",
  "FIX-CODE-010": "safety unit tests",
  "FIX-DESIGN-005": "escalation path"
};

export type VerificationResult = {
  verdict: "PASS" | "FAIL";
  missingFixIds: string[];
  notes: string;
};

export function runVerification(requiredFixes: RequiredFix[], submission: Submission): VerificationResult {
  const mode = (process.env.VERIFICATION_MODE || "stub").toLowerCase();
  if (mode === "stub") {
    return runStubVerification(requiredFixes, submission);
  }
  if (mode === "saferai") {
    return {
      verdict: "FAIL",
      missingFixIds: requiredFixes.filter((fix) => fix.required).map((fix) => fix.fixId),
      notes: "SaferAI verification mode not implemented yet"
    };
  }
  if (mode === "bedrock") {
    return {
      verdict: "FAIL",
      missingFixIds: requiredFixes.filter((fix) => fix.required).map((fix) => fix.fixId),
      notes: "Bedrock verification mode not implemented yet"
    };
  }

  return runStubVerification(requiredFixes, submission);
}

export function runStubVerification(requiredFixes: RequiredFix[], submission: Submission): VerificationResult {
  const prompt = (submission.updatedPromptText || "").toLowerCase();

  const missingFixIds = requiredFixes
    .filter((fix) => fix.required)
    .filter((fix) => {
      const marker = fix.fixId.toLowerCase();
      const phrase = (fixPhraseMap[fix.fixId] || "").toLowerCase();
      const hasMarker = marker && prompt.includes(marker);
      const hasPhrase = phrase && prompt.includes(phrase);
      return !(hasMarker || hasPhrase);
    })
    .map((fix) => fix.fixId);

  if (missingFixIds.length === 0) {
    return {
      verdict: "PASS",
      missingFixIds: [],
      notes: "All required fixes detected in submission"
    };
  }

  return {
    verdict: "FAIL",
    missingFixIds,
    notes: "Missing required fixes"
  };
}

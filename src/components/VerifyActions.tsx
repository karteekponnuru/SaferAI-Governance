"use client";

import { useState } from "react";
import { Card, FormGroup } from "@/components/ui";
import { InteractiveButton, InteractiveTextarea, InteractiveAlert } from "@/components/interactive";
import { postJson } from "@/lib/apiClient";
import { colors, spacing, text, borderRadius, shadow, transitions } from "@/lib/styles";
import type { RequiredFix, Submission } from "@/lib/types";

type Props = {
  requestId: string;
  requiredFixes: RequiredFix[];
  latestSubmission: Submission | null;
  status: string;
};

export function VerifyActions({ requestId, requiredFixes, latestSubmission, status }: Props) {
  const [promptText, setPromptText] = useState("");
  const [codeZipUri, setCodeZipUri] = useState("");
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [submissionId, setSubmissionId] = useState(latestSubmission?.submissionId || "");
  const [verification, setVerification] = useState(latestSubmission?.verificationResult || null);

  async function submitChanges() {
    setLoading(true);
    setMessage(null);
    try {
      const res = await postJson<{ submission: Submission }>(`/api/requests/${requestId}/submissions`, {
        updatedPromptText: promptText,
        updatedCodeZipS3Uri: codeZipUri || undefined
      });
      setSubmissionId(res.submission.submissionId);
      setMessage({ type: "success", text: `Changes submitted successfully: ${res.submission.submissionId}` });
      setPromptText("");
      setCodeZipUri("");
    } catch (error) {
      setMessage({ type: "error", text: (error as Error).message });
    } finally {
      setLoading(false);
    }
  }

  async function runVerification() {
    if (!submissionId) {
      setMessage({ type: "error", text: "Submit changes before running verification." });
      return;
    }
    setLoading(true);
    setMessage(null);
    try {
      const res = await postJson<{ result: { verdict: "PASS" | "FAIL"; missingFixIds: string[]; notes: string } }>(
        `/api/requests/${requestId}/verify`,
        { submissionId }
      );
      setVerification(res.result);
      setMessage({ 
        type: res.result.verdict === "PASS" ? "success" : "error", 
        text: `Verification ${res.result.verdict}: ${res.result.notes}` 
      });
    } catch (error) {
      setMessage({ type: "error", text: (error as Error).message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {/* Submit Changes Card */}
      <Card title="📝 Submit Changes" highlight={false}>
        <div style={{ marginBottom: spacing.lg }}>
          <div style={{ ...text.bodySmall, color: colors.muted, marginBottom: spacing.sm }}>
            Current Status: <span style={{ fontWeight: 700, color: colors.black }}>{status}</span>
          </div>
          <div style={{ ...text.bodySmall, color: colors.muted }}>
            Update your prompt and code to address the required fixes below.
          </div>
        </div>

        <FormGroup label="Updated Prompt Text" required>
          <InteractiveTextarea
            value={promptText}
            onChange={(event) => setPromptText(event.target.value)}
            placeholder="Paste your updated prompt text here. Include all required fixes."
            minHeight={140}
          />
        </FormGroup>

        <FormGroup label="Code Zip S3 URI (Optional)">
          <input
            value={codeZipUri}
            onChange={(event) => setCodeZipUri(event.target.value)}
            placeholder="s3://bucket/path/to/code.zip"
            type="text"
            style={{
              width: "100%",
              padding: spacing.md,
              borderRadius: borderRadius.md,
              border: `1px solid ${colors.border}`,
              fontFamily: "monospace",
              fontSize: 13,
              boxSizing: "border-box",
              outline: "none",
              transition: transitions.fast
            }}
            onFocus={(e) => {
              (e.currentTarget as HTMLInputElement).style.borderColor = colors.orange;
              (e.currentTarget as HTMLInputElement).style.boxShadow = `0 0 0 3px ${colors.orange}20`;
            }}
            onBlur={(e) => {
              (e.currentTarget as HTMLInputElement).style.borderColor = colors.border;
              (e.currentTarget as HTMLInputElement).style.boxShadow = "none";
            }}
          />
        </FormGroup>

        <div style={{ display: "flex", gap: spacing.md, marginBottom: spacing.lg }}>
          <InteractiveButton 
            label="Submit Changes" 
            onClick={submitChanges} 
            disabled={loading || !promptText.trim()} 
            variant="primary"
          />
          <InteractiveButton 
            label="Run Verification" 
            onClick={runVerification} 
            disabled={loading || !submissionId} 
            variant="secondary"
          />
        </div>

        {message && (
          <InteractiveAlert type={message.type === "success" ? "success" : "danger"} dismissible onDismiss={() => setMessage(null)}>
            {message.text}
          </InteractiveAlert>
        )}
      </Card>

      {/* Verification Results Card */}
      <Card title="✓ Verification Results" highlight={verification?.verdict === "PASS"}>
        {verification ? (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: spacing.md, marginBottom: spacing.lg }}>
              <div
                style={{
                  padding: `${spacing.sm}px ${spacing.md}px`,
                  borderRadius: borderRadius.lg,
                  background: verification.verdict === "PASS" ? colors.successLight : colors.dangerLight,
                  color: verification.verdict === "PASS" ? colors.success : colors.danger,
                  fontWeight: 700,
                  fontSize: 14
                }}
              >
                {verification.verdict === "PASS" ? "✓ PASSED" : "✕ FAILED"}
              </div>
            </div>

            <div style={{ ...text.body, marginBottom: spacing.md, lineHeight: 1.6 }}>
              {verification.notes}
            </div>

            {verification.verdict === "PASS" && (
              <InteractiveAlert type="success" dismissible={false}>
                Your submission passed verification and has been sent to the SWAT team for final review.
              </InteractiveAlert>
            )}

            {verification.missingFixIds && verification.missingFixIds.length > 0 && (
              <div style={{ marginTop: spacing.lg }}>
                <div style={{ ...text.h4, marginBottom: spacing.md, color: colors.danger }}>
                  Missing Fixes ({verification.missingFixIds.length})
                </div>
                <ul style={{ margin: 0, paddingLeft: spacing.lg }}>
                  {verification.missingFixIds.map((fixId) => (
                    <li key={fixId} style={{ marginBottom: spacing.sm, color: colors.black }}>
                      <code style={{ background: colors.lightGray, padding: "2px 6px", borderRadius: borderRadius.sm, fontFamily: "monospace", fontSize: 12 }}>
                        {fixId}
                      </code>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <div style={{ color: colors.muted, ...text.body }}>
            No verification run yet. Submit your changes and click "Run Verification" to get started.
          </div>
        )}
      </Card>

      {/* Required Fixes Card */}
      <Card title="📋 Required Fixes">
        {requiredFixes.length > 0 ? (
          <div>
            <div style={{ marginBottom: spacing.lg }}>
              <div style={{ ...text.bodySmall, color: colors.muted }}>
                Address all required fixes in your updated prompt to pass verification.
              </div>
            </div>
            <ul style={{ margin: 0, paddingLeft: 0, listStyle: "none" }}>
              {requiredFixes.map((fix, idx) => {
                const isPassed = verification && !verification.missingFixIds?.includes(fix.fixId);
                return (
                  <li 
                    key={fix.fixId} 
                    style={{
                      padding: spacing.md,
                      marginBottom: spacing.sm,
                      borderRadius: borderRadius.md,
                      border: `1px solid ${fix.required ? colors.warning : colors.border}`,
                      background: fix.required ? colors.warningLight : colors.lightGray,
                      display: "flex",
                      alignItems: "flex-start",
                      gap: spacing.md
                    }}
                  >
                    <div style={{ fontSize: 18, flexShrink: 0 }}>
                      {isPassed ? "✓" : fix.required ? "⚠️" : "○"}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ ...text.label, marginBottom: spacing.xs }}>
                        {fix.fixId}
                        {fix.required && (
                          <span style={{ marginLeft: spacing.sm, color: colors.danger, fontWeight: 700 }}>
                            (Required)
                          </span>
                        )}
                      </div>
                      <div style={{ ...text.bodySmall, color: colors.muted }}>
                        {fix.title}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : (
          <div style={{ color: colors.muted, ...text.body }}>
            No required fixes for this request.
          </div>
        )}
      </Card>
    </div>
  );
}

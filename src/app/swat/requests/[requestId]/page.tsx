import Link from "next/link";
import { getBaseUrl } from "@/lib/serverBase";
import { PageShell, Card, Badge, Divider, Toolbar, Button } from "@/components/ui";
import { SwatDecisionForm } from "@/components/SwatDecisionForm";
import { getJsonServer } from "@/lib/apiClient";
import { colors, spacing, text, borderRadius } from "@/lib/styles";
import type { AuditEvent, Request, Submission } from "@/lib/types";

export default async function SwatRequestPage({ params }: { params: { requestId: string } }) {
  const baseUrl = getBaseUrl();

  const data = await getJsonServer<{
    request: Request;
    auditEvents: AuditEvent[];
    latestSubmission: Submission | null;
  }>(baseUrl, `/api/requests/${params.requestId}`);

  const { request, auditEvents } = data;
  const missingFixes = request.verification.missingFixIds || [];

  return (
    <PageShell title={`Request ${request.requestId}`} subtitle="SWAT Review Workspace">
      {/* Toolbar */}
      <Toolbar>
        <Link 
          href="/swat/queue" 
          style={{ 
            fontWeight: 600, 
            color: colors.orange,
            textDecoration: "none"
          }}
        >
          ← Back to Queue
        </Link>
        <div style={{ ...text.bodySmall, color: colors.muted }}>
          Owner: <span style={{ fontWeight: 600, color: colors.black }}>{request.ownerEmail}</span>
        </div>
        <div style={{ marginLeft: "auto" }}>
          <Link href={`/verify/${request.requestId}`} style={{ textDecoration: "none" }}>
            <Button label="Open Developer View" variant="secondary" size="sm" />
          </Link>
        </div>
      </Toolbar>

      {/* Summary Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: spacing.lg, marginBottom: spacing.xl }}>
        {/* Summary Card */}
        <Card title="📋 Summary" highlight={true}>
          <div style={{ display: "flex", flexDirection: "column", gap: spacing.md }}>
            <div>
              <div style={{ ...text.label, marginBottom: spacing.xs }}>Application</div>
              <div style={{ ...text.h4, margin: 0 }}>{request.appName}</div>
            </div>
            <Divider />
            <div>
              <div style={{ ...text.label, marginBottom: spacing.xs }}>Owner</div>
              <div style={{ ...text.body }}>{request.ownerEmail}</div>
            </div>
            <div>
              <div style={{ ...text.label, marginBottom: spacing.xs }}>Risk Level</div>
              <Badge 
                text={request.riskLevel} 
                tone={request.riskLevel === "RED" ? "danger" : request.riskLevel === "AMBER" ? "warning" : "success"}
                size="lg"
              />
            </div>
            <div>
              <div style={{ ...text.label, marginBottom: spacing.xs }}>AI Recommendation</div>
              <div style={{ ...text.body, fontWeight: 600 }}>{request.aiRecommendation}</div>
            </div>
            <div>
              <div style={{ ...text.label, marginBottom: spacing.xs }}>AgentZ Involved</div>
              <div style={{ ...text.body }}>
                {request.agentZ ? (
                  <span style={{ color: colors.danger, fontWeight: 700 }}>✓ Yes</span>
                ) : (
                  <span style={{ color: colors.success, fontWeight: 700 }}>✗ No</span>
                )}
              </div>
            </div>
            <div>
              <div style={{ ...text.label, marginBottom: spacing.xs }}>Status</div>
              <Badge text={request.status} tone="info" size="lg" />
            </div>
          </div>
        </Card>

        {/* Fixes & Verification Card */}
        <Card title="✓ Fixes & Verification">
          <div style={{ marginBottom: spacing.lg }}>
            <div style={{ ...text.label, marginBottom: spacing.md }}>Required Fixes</div>
            <ul style={{ margin: 0, paddingLeft: 0, listStyle: "none" }}>
              {request.requiredFixes.map((fix) => {
                const passed = !fix.required || !missingFixes.includes(fix.fixId);
                return (
                  <li 
                    key={fix.fixId} 
                    style={{ 
                      display: "flex", 
                      alignItems: "center", 
                      gap: spacing.sm, 
                      marginBottom: spacing.sm,
                      padding: spacing.sm,
                      borderRadius: borderRadius.md,
                      background: passed ? colors.successLight : colors.dangerLight
                    }}
                  >
                    <Badge 
                      text={passed ? "PASS" : "FAIL"} 
                      tone={passed ? "success" : "danger"}
                      size="sm"
                    />
                    <span style={{ ...text.body }}>
                      <code style={{ fontFamily: "monospace", fontWeight: 600 }}>{fix.fixId}</code>
                    </span>
                    <span style={{ ...text.bodySmall, color: colors.muted }}>- {fix.title}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <Divider />

          <div style={{ marginTop: spacing.lg }}>
            <div style={{ ...text.label, marginBottom: spacing.md }}>Missing Fix IDs</div>
            {missingFixes.length ? (
              <ul style={{ margin: 0, paddingLeft: spacing.lg }}>
                {missingFixes.map((fixId) => (
                  <li key={fixId} style={{ ...text.body, marginBottom: spacing.xs }}>
                    <code style={{ background: colors.dangerLight, padding: "2px 6px", borderRadius: borderRadius.sm, color: colors.danger, fontWeight: 600 }}>
                      {fixId}
                    </code>
                  </li>
                ))}
              </ul>
            ) : (
              <div style={{ ...text.bodySmall, color: colors.success, fontWeight: 600 }}>✓ All fixes addressed</div>
            )}
          </div>
        </Card>

        {/* Artifacts Card */}
        <Card title="📦 Artifacts">
          {Object.entries(request.s3Uris).length > 0 ? (
            <ul style={{ margin: 0, paddingLeft: 0, listStyle: "none" }}>
              {Object.entries(request.s3Uris).map(([key, value]) => (
                <li key={key} style={{ marginBottom: spacing.md }}>
                  <div style={{ ...text.label, marginBottom: spacing.xs, color: colors.muted }}>
                    {key}
                  </div>
                  {value ? (
                    <a 
                      href={value}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: colors.orange,
                        textDecoration: "none",
                        fontWeight: 600,
                        wordBreak: "break-all",
                        transition: "opacity 150ms ease-in-out"
                      }}
                      onMouseEnter={(e) => (e.currentTarget as HTMLAnchorElement).style.opacity = "0.8"}
                      onMouseLeave={(e) => (e.currentTarget as HTMLAnchorElement).style.opacity = "1"}
                    >
                      {value.substring(0, 50)}...
                    </a>
                  ) : (
                    <div style={{ ...text.bodySmall, color: colors.muted }}>N/A</div>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <div style={{ ...text.bodySmall, color: colors.muted }}>No artifacts available</div>
          )}
        </Card>

        {/* Decision Card */}
        <Card title="🎯 Make Decision">
          <SwatDecisionForm requestId={request.requestId} />
        </Card>
      </div>

      {/* Audit Timeline Card */}
      <Card title="📜 Audit Timeline">
        {auditEvents.length ? (
          <div style={{ display: "flex", flexDirection: "column", gap: spacing.lg }}>
            {auditEvents.map((event, idx) => (
              <div key={event.id}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: spacing.md }}>
                  <div
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: colors.orange,
                      marginTop: 8,
                      flexShrink: 0
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ ...text.label, marginBottom: spacing.xs }}>
                      {event.action}
                    </div>
                    <div style={{ ...text.bodySmall, color: colors.muted, marginBottom: spacing.sm }}>
                      {event.timestamp} • <span style={{ fontWeight: 600 }}>{event.actorRole}</span>
                    </div>
                    {event.fromStatus && event.toStatus && (
                      <div style={{ ...text.bodySmall, background: colors.lightGray, padding: spacing.sm, borderRadius: borderRadius.md }}>
                        <code style={{ fontFamily: "monospace" }}>
                          {event.fromStatus} → {event.toStatus}
                        </code>
                      </div>
                    )}
                  </div>
                </div>
                {idx < auditEvents.length - 1 && (
                  <div
                    style={{
                      height: 16,
                      marginLeft: 3,
                      borderLeft: `2px solid ${colors.border}`
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        ) : (
          <div style={{ ...text.body, color: colors.muted, textAlign: "center", padding: spacing.lg }}>
            No events yet.
          </div>
        )}
      </Card>
    </PageShell>
  );
}

import Link from "next/link";
import { getBaseUrl } from "@/lib/serverBase";
import { PageShell, Card, Toolbar, Button, Badge } from "@/components/ui";
import { VerifyActions } from "@/components/VerifyActions";
import { getJsonServer } from "@/lib/apiClient";
import { colors, spacing, text } from "@/lib/styles";
import type { AuditEvent, Request, Submission } from "@/lib/types";

export default async function VerifyPage({ params }: { params: { requestId: string } }) {
  const baseUrl = getBaseUrl();

  const data = await getJsonServer<{
    request: Request;
    auditEvents: AuditEvent[];
    latestSubmission: Submission | null;
  }>(baseUrl, `/api/requests/${params.requestId}`);

  const { request, latestSubmission } = data;

  return (
    <PageShell title={`Verify ${request.requestId}`} subtitle="Developer Verification Portal">
      {/* Toolbar */}
      <Toolbar>
        <Link 
          href="/" 
          style={{ 
            fontWeight: 600,
            color: colors.orange,
            textDecoration: "none"
          }}
        >
          ← Back Home
        </Link>
        <div style={{ ...text.bodySmall, color: colors.muted }}>
          Owner: <span style={{ fontWeight: 600, color: colors.black }}>{request.ownerEmail}</span>
        </div>
        <div style={{ marginLeft: "auto" }}>
          <Link href={`/swat/requests/${request.requestId}`} style={{ textDecoration: "none" }}>
            <Button label="Open SWAT View" variant="secondary" size="sm" />
          </Link>
        </div>
      </Toolbar>

      {/* Summary Card */}
      <Card title="📋 Request Summary" highlight={true}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: spacing.lg }}>
          <div>
            <div style={{ ...text.label, marginBottom: spacing.xs }}>Application</div>
            <div style={{ ...text.h4, margin: 0 }}>{request.appName}</div>
          </div>
          <div>
            <div style={{ ...text.label, marginBottom: spacing.xs }}>Owner Email</div>
            <div style={{ ...text.body }}>{request.ownerEmail}</div>
          </div>
          <div>
            <div style={{ ...text.label, marginBottom: spacing.xs }}>Current Status</div>
            <Badge text={request.status} tone="info" size="lg" />
          </div>
          <div>
            <div style={{ ...text.label, marginBottom: spacing.xs }}>Risk Level</div>
            <Badge 
              text={request.riskLevel} 
              tone={request.riskLevel === "RED" ? "danger" : request.riskLevel === "AMBER" ? "warning" : "success"}
              size="lg"
            />
          </div>
        </div>
      </Card>

      {/* Verification Actions */}
      <VerifyActions
        requestId={request.requestId}
        requiredFixes={request.requiredFixes}
        latestSubmission={latestSubmission}
        status={request.status}
      />
    </PageShell>
  );
}

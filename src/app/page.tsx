import Link from "next/link";
import { PageShell, Card, Button, Toolbar, Badge, Alert } from "@/components/ui";
import { colors, spacing, text, borderRadius } from "@/lib/styles";

export default function HomePage() {
  return (
    <PageShell title="Welcome to SaferAI Governance" subtitle="Choose your portal to continue">
      <Toolbar>
        <Badge text="Live" tone="success" size="md" />
        <div style={{ ...text.label, color: colors.black }}>Governance workflows are running in mock-auth mode.</div>
        <div style={{ marginLeft: "auto", ...text.bodySmall, color: colors.muted }}>
          Role can be overridden with <code style={{ background: colors.lightGray, padding: "2px 6px", borderRadius: borderRadius.sm }}>x-user-role</code>
        </div>
      </Toolbar>

      {/* Main Portal Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: spacing.lg, marginBottom: spacing.xl }}>
        {/* SWAT Portal Card */}
        <Card highlight={false}>
          <div style={{ marginBottom: spacing.lg }}>
            <div style={{ fontSize: 28, marginBottom: spacing.sm }}>🛡️</div>
            <div style={{ ...text.h3, marginBottom: spacing.sm }}>SWAT Portal</div>
            <p style={{ ...text.body, color: colors.muted, lineHeight: 1.7 }}>
              Review queue, inspect artifacts, and make final decisions on governance requests. Role is inferred from the <code style={{ background: colors.lightGray, padding: "2px 6px", borderRadius: borderRadius.sm }}>x-user-role</code> header (defaults to SWAT in <code style={{ background: colors.lightGray, padding: "2px 6px", borderRadius: borderRadius.sm }}>/swat</code>).
            </p>
          </div>
          <div style={{ display: "flex", gap: spacing.md }}>
            <Link href="/swat/queue" style={{ textDecoration: "none" }}>
              <Button label="Go to SWAT Queue" variant="primary" />
            </Link>
          </div>
        </Card>

        {/* Developer Verification Card */}
        <Card highlight={false}>
          <div style={{ marginBottom: spacing.lg }}>
            <div style={{ fontSize: 28, marginBottom: spacing.sm }}>👨‍💻</div>
            <div style={{ ...text.h3, marginBottom: spacing.sm }}>Developer Verification</div>
            <p style={{ ...text.body, color: colors.muted, lineHeight: 1.7 }}>
              Submit prompt and code updates, then run verification to ensure all required fixes are addressed. Role is inferred from the <code style={{ background: colors.lightGray, padding: "2px 6px", borderRadius: borderRadius.sm }}>x-user-role</code> header (defaults to DEV in <code style={{ background: colors.lightGray, padding: "2px 6px", borderRadius: borderRadius.sm }}>/verify</code>).
            </p>
          </div>
          <div style={{ display: "flex", gap: spacing.md }}>
            <Link href="/verify/REQ-1001" style={{ textDecoration: "none" }}>
              <Button label="Open Verification" variant="secondary" />
            </Link>
          </div>
        </Card>
      </div>

      {/* Info Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: spacing.lg }}>
        {/* Quick Tips Card */}
        <Card title="⚡ Quick Tips">
          <ul style={{ margin: 0, paddingLeft: spacing.lg, color: colors.black }}>
            <li style={{ marginBottom: spacing.sm, ...text.body }}>
              Seed data via <code style={{ background: colors.lightGray, padding: "2px 6px", borderRadius: borderRadius.sm }}>POST /api/requests/seed</code>
            </li>
            <li style={{ marginBottom: spacing.sm, ...text.body }}>
              Use <code style={{ background: colors.lightGray, padding: "2px 6px", borderRadius: borderRadius.sm }}>REPO_PROVIDER</code> to switch stores between local and DynamoDB
            </li>
            <li style={{ ...text.body }}>
              Verification mode is set by <code style={{ background: colors.lightGray, padding: "2px 6px", borderRadius: borderRadius.sm }}>VERIFICATION_MODE</code> environment variable
            </li>
          </ul>
        </Card>

        {/* Status Highlights Card */}
        <Card title="📊 Status Highlights">
          <div style={{ display: "flex", gap: spacing.md, flexWrap: "wrap", marginBottom: spacing.lg }}>
            <Badge text="High Risk" tone="danger" size="lg" />
            <Badge text="Verification Needed" tone="warning" size="lg" />
            <Badge text="Approved" tone="success" size="lg" />
          </div>
          <div style={{ ...text.bodySmall, color: colors.muted }}>
            Use the queue filters to focus on what needs action. Filter by risk level, agent type, or verification status.
          </div>
        </Card>

        {/* Architecture Card */}
        <Card title="🏗️ Architecture">
          <div style={{ ...text.bodySmall, color: colors.muted, lineHeight: 1.7 }}>
            <p style={{ marginBottom: spacing.sm }}>
              <strong style={{ color: colors.black }}>Frontend:</strong> Next.js with TypeScript and inline CSS styling
            </p>
            <p style={{ marginBottom: spacing.sm }}>
              <strong style={{ color: colors.black }}>Backend:</strong> AWS Lambda + DynamoDB (Python 3.11)
            </p>
            <p>
              <strong style={{ color: colors.black }}>Deployment:</strong> S3 + CloudFront for UI, API Gateway for APIs
            </p>
          </div>
        </Card>
      </div>

      {/* Info Alert */}
      <Alert type="info" dismissible={false}>
        <strong>Getting Started:</strong> Select a portal above to begin. The SWAT team reviews requests while developers verify their changes.
      </Alert>
    </PageShell>
  );
}

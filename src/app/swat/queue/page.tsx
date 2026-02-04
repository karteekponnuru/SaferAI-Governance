import Link from "next/link";
import { PageShell, Card, Table, Badge, Toolbar, Select, Checkbox } from "@/components/ui";
import { colors, spacing, text, borderRadius } from "@/lib/styles";
import { getJsonServer } from "@/lib/apiClient";
import type { Request } from "@/lib/types";
import { getBaseUrl } from "@/lib/serverBase";

function ageLabel(createdAt: string) {
  const diffMs = Date.now() - new Date(createdAt).getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return "<1d";
  return `${diffDays}d`;
}

function statusTone(status: string): "danger" | "success" | "warning" {
  if (status.includes("FAILED") || status.includes("REJECTED")) return "danger";
  if (status.includes("PASSED") || status.includes("APPROVED")) return "success";
  return "warning";
}

export default async function SwatQueuePage({
  searchParams
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const query = new URLSearchParams();
  const agentZOnly = searchParams.agentZOnly === "true";
  const needsAction = searchParams.needsAction === "true";
  const verificationPassed = searchParams.verificationPassed === "true";
  const riskLevel = typeof searchParams.riskLevel === "string" ? searchParams.riskLevel : "";
  const sort = typeof searchParams.sort === "string" ? searchParams.sort : "newest";

  if (agentZOnly) query.set("agentZOnly", "true");
  if (needsAction) query.set("needsAction", "true");
  if (verificationPassed) query.set("verificationPassed", "true");
  if (riskLevel) query.set("riskLevel", riskLevel);
  if (sort) query.set("sort", sort);

  const baseUrl = getBaseUrl();
  const data = await getJsonServer<{ requests: Request[] }>(baseUrl, `/api/requests?${query.toString()}`);
  const rows = data.requests.map((req) => [
    <Link 
      key={`${req.requestId}-link`} 
      href={`/swat/requests/${req.requestId}`}
      style={{ 
        color: colors.orange, 
        textDecoration: "none",
        fontWeight: 600,
        transition: "opacity 150ms ease-in-out"
      }}
      onMouseEnter={(e) => (e.currentTarget as HTMLAnchorElement).style.opacity = "0.8"}
      onMouseLeave={(e) => (e.currentTarget as HTMLAnchorElement).style.opacity = "1"}
    >
      {req.requestId}
    </Link>,
    <div style={{ ...text.body }}>{req.appName}</div>,
    <div style={{ ...text.bodySmall, color: colors.muted }}>{req.reviewType}</div>,
    <Badge text={req.mode} tone="neutral" size="sm" />,
    <Badge 
      text={req.riskLevel} 
      tone={req.riskLevel === "RED" ? "danger" : req.riskLevel === "AMBER" ? "warning" : "success"}
      size="sm"
    />,
    <div style={{ ...text.bodySmall }}>{req.aiRecommendation}</div>,
    <Badge 
      text={req.verification.latestVerdict || "N/A"} 
      tone={req.verification.latestVerdict === "PASS" ? "success" : req.verification.latestVerdict === "FAIL" ? "danger" : "neutral"}
      size="sm"
    />,
    <Badge 
      text={req.status} 
      tone={statusTone(req.status)}
      size="sm"
    />,
    <div style={{ ...text.bodySmall, color: colors.muted, fontWeight: 600 }}>{ageLabel(req.createdAt)}</div>
  ]);

  return (
    <PageShell title="SWAT Queue" subtitle="Review and manage active governance requests">
      {/* Toolbar */}
      <Toolbar>
        <Badge text={`${rows.length} Requests`} tone="info" size="lg" />
        <div style={{ ...text.bodySmall, color: colors.muted }}>
          Sort and filter to focus on high-risk, AgentZ, or verification-passed items.
        </div>
        <div style={{ marginLeft: "auto", ...text.bodySmall, color: colors.muted }}>
          Updated: {new Date().toLocaleString()}
        </div>
      </Toolbar>

      {/* Filters Card */}
      <Card title="🔍 Filters & Search">
        <form method="get" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: spacing.lg }}>
          {/* Checkboxes */}
          <div style={{ gridColumn: "1 / -1", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: spacing.lg }}>
            <label style={{ display: "flex", alignItems: "center", gap: spacing.md, cursor: "pointer" }}>
              <input 
                type="checkbox" 
                name="agentZOnly" 
                defaultChecked={agentZOnly}
                style={{ width: 18, height: 18, cursor: "pointer", accentColor: colors.orange }}
              />
              <span style={{ ...text.body }}>AgentZ Only</span>
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: spacing.md, cursor: "pointer" }}>
              <input 
                type="checkbox" 
                name="needsAction" 
                defaultChecked={needsAction}
                style={{ width: 18, height: 18, cursor: "pointer", accentColor: colors.orange }}
              />
              <span style={{ ...text.body }}>Needs Action</span>
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: spacing.md, cursor: "pointer" }}>
              <input 
                type="checkbox" 
                name="verificationPassed" 
                defaultChecked={verificationPassed}
                style={{ width: 18, height: 18, cursor: "pointer", accentColor: colors.orange }}
              />
              <span style={{ ...text.body }}>Verification Passed</span>
            </label>
          </div>

          {/* Select Dropdowns */}
          <div>
            <label style={{ ...text.label, display: "block", marginBottom: spacing.sm }}>Risk Level</label>
            <select
              name="riskLevel"
              defaultValue={riskLevel}
              style={{
                width: "100%",
                padding: `${spacing.sm}px ${spacing.md}px`,
                borderRadius: borderRadius.md,
                border: `1px solid ${colors.border}`,
                fontFamily: "inherit",
                fontSize: 14,
                outline: "none",
                cursor: "pointer",
                backgroundColor: colors.white
              }}
            >
              <option value="">Any Risk Level</option>
              <option value="GREEN">🟢 GREEN</option>
              <option value="AMBER">🟠 AMBER</option>
              <option value="RED">🔴 RED</option>
            </select>
          </div>

          <div>
            <label style={{ ...text.label, display: "block", marginBottom: spacing.sm }}>Sort By</label>
            <select
              name="sort"
              defaultValue={sort}
              style={{
                width: "100%",
                padding: `${spacing.sm}px ${spacing.md}px`,
                borderRadius: borderRadius.md,
                border: `1px solid ${colors.border}`,
                fontFamily: "inherit",
                fontSize: 14,
                outline: "none",
                cursor: "pointer",
                backgroundColor: colors.white
              }}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>

          {/* Submit Button */}
          <div style={{ gridColumn: "1 / -1", display: "flex", gap: spacing.md }}>
            <button
              type="submit"
              style={{
                background: colors.orange,
                color: "white",
                border: "none",
                borderRadius: borderRadius.md,
                fontWeight: 700,
                padding: `${spacing.sm}px ${spacing.lg}px`,
                cursor: "pointer",
                fontSize: 14,
                transition: "all 150ms ease-in-out",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 4px 8px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";
              }}
            >
              Apply Filters
            </button>
            <a 
              href="/swat/queue"
              style={{
                background: colors.darkNavy,
                color: "white",
                border: "none",
                borderRadius: borderRadius.md,
                fontWeight: 700,
                padding: `${spacing.sm}px ${spacing.lg}px`,
                cursor: "pointer",
                fontSize: 14,
                textDecoration: "none",
                display: "inline-block",
                transition: "all 150ms ease-in-out"
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 8px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";
              }}
            >
              Clear Filters
            </a>
          </div>
        </form>
      </Card>

      {/* Requests Table Card */}
      <Card title={`📋 Requests (${rows.length})`}>
        {rows.length > 0 ? (
          <Table
            headers={[
              "Request ID",
              "App",
              "Review Type",
              "Mode",
              "Risk",
              "AI Rec",
              "Verification",
              "Status",
              "Age"
            ]}
            rows={rows}
            striped={true}
          />
        ) : (
          <div style={{ ...text.body, color: colors.muted, textAlign: "center", padding: spacing.lg }}>
            No requests found matching your filters.
          </div>
        )}
      </Card>
    </PageShell>
  );
}

"use client";

import { useState } from "react";
import { FormGroup } from "@/components/ui";
import { InteractiveButton, InteractiveTextarea, InteractiveAlert } from "@/components/interactive";
import { postJson } from "@/lib/apiClient";
import { colors, spacing, text, borderRadius, transitions } from "@/lib/styles";

export function SwatDecisionForm({ requestId }: { requestId: string }) {
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  async function submit(decision: "APPROVE" | "NEEDS_WORK" | "REJECT") {
    if ((decision === "NEEDS_WORK" || decision === "REJECT") && !notes.trim()) {
      setMessage({ type: "error", text: "Decision notes are required for this action." });
      return;
    }

    setLoading(true);
    setMessage(null);
    try {
      await postJson(`/api/requests/${requestId}/swat-decision`, { decision, notes });
      setMessage({ type: "success", text: `Decision recorded: ${decision}` });
      setNotes("");
    } catch (error) {
      setMessage({ type: "error", text: (error as Error).message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <FormGroup label="Decision Notes" required={false}>
    <InteractiveTextarea
        value={notes}
        onChange={(event) => setNotes(event.target.value)}
        placeholder="Add notes to explain your decision (required for 'Needs Work' or 'Reject')"
        minHeight={110}
      />
      </FormGroup>

      <div style={{ display: "flex", gap: spacing.md, flexWrap: "wrap", marginBottom: spacing.lg }}>
        <InteractiveButton 
          label="✓ Approve" 
          onClick={() => submit("APPROVE")} 
          disabled={loading}
          variant="primary"
        />
        <InteractiveButton 
          label="⟳ Needs Work" 
          onClick={() => submit("NEEDS_WORK")} 
          disabled={loading}
          variant="secondary"
        />
        <InteractiveButton 
          label="✕ Reject" 
          onClick={() => submit("REJECT")} 
          disabled={loading}
          variant="danger"
        />
      </div>

      {message && (
        <InteractiveAlert 
          type={message.type === "success" ? "success" : "danger"} 
          dismissible 
          onDismiss={() => setMessage(null)}
        >
          {message.text}
        </InteractiveAlert>
      )}
    </div>
  );
}

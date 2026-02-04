import { getRepository } from "@/lib/repo.provider";
import { makeId, nowIso } from "@/lib/id";
import type { Role, Status } from "@/lib/types";

export async function appendAudit(
  requestId: string,
  action: string,
  fromStatus: Status | undefined,
  toStatus: Status | undefined,
  actorRole: Role,
  actorEmail: string,
  details?: Record<string, unknown>
): Promise<void> {
  const repository = getRepository();
  await repository.appendAuditEvent({
    id: makeId("AUD"),
    requestId,
    actorRole,
    action,
    fromStatus,
    toStatus,
    timestamp: nowIso(),
    details: {
      actorEmail,
      ...details
    }
  });
}

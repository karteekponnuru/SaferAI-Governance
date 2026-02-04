import type { AuditEvent, DbShape, Request, Submission } from "./types";

export type RequestFilters = {
  agentZOnly?: boolean;
  needsAction?: boolean;
  verificationPassed?: boolean;
  riskLevel?: "GREEN" | "AMBER" | "RED";
  sort?: "newest" | "oldest";
};

export interface Repository {
  getAllRequests(filters?: RequestFilters): Promise<Request[]>;
  getRequestById(requestId: string): Promise<Request | null>;
  getAuditEvents(requestId: string): Promise<AuditEvent[]>;
  getLatestSubmission(requestId: string): Promise<Submission | null>;
  createSubmission(submission: Submission): Promise<void>;
  updateRequest(request: Request): Promise<void>;
  appendAuditEvent(event: AuditEvent): Promise<void>;
  replaceDb(nextDb: DbShape): Promise<void>;
  getDb(): Promise<DbShape>;
}

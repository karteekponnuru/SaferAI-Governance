import type { AuditEvent, DbShape, Request, Submission } from "./types";
import type { Repository, RequestFilters } from "./repo";

// TODO: Replace placeholders with AWS SDK v3 DynamoDB client code.
// This file is a skeleton to show how the Repository interface will map to DynamoDB operations.

export class DynamoRepository implements Repository {
  async getAllRequests(_filters?: RequestFilters): Promise<Request[]> {
    // TODO: Scan or Query with GSI for filters and sorting.
    return [];
  }

  async getRequestById(_requestId: string): Promise<Request | null> {
    // TODO: GetItem by PK.
    return null;
  }

  async getAuditEvents(_requestId: string): Promise<AuditEvent[]> {
    // TODO: Query AuditEvents table by requestId.
    return [];
  }

  async getLatestSubmission(_requestId: string): Promise<Submission | null> {
    // TODO: Query Submissions table by requestId and sort by submittedAt.
    return null;
  }

  async createSubmission(_submission: Submission): Promise<void> {
    // TODO: PutItem into Submissions table.
  }

  async updateRequest(_request: Request): Promise<void> {
    // TODO: PutItem or UpdateItem in Requests table.
  }

  async appendAuditEvent(_event: AuditEvent): Promise<void> {
    // TODO: PutItem into AuditEvents table.
  }

  async replaceDb(_nextDb: DbShape): Promise<void> {
    // TODO: Not supported for DynamoDB; keep for interface compatibility.
    throw new Error("replaceDb not supported for DynamoDB repository");
  }

  async getDb(): Promise<DbShape> {
    // TODO: Not supported for DynamoDB; keep for interface compatibility.
    return { requests: [], submissions: [], auditEvents: [] };
  }
}


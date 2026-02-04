import { promises as fs } from "fs";
import path from "path";
import type { AuditEvent, DbShape, Request, Submission } from "./types";
import type { Repository, RequestFilters } from "./repo";

const dbPath = path.join(process.cwd(), "data", "db.json");

async function readDb(): Promise<DbShape> {
  try {
    const raw = await fs.readFile(dbPath, "utf-8");
    return JSON.parse(raw) as DbShape;
  } catch (error) {
    return { requests: [], submissions: [], auditEvents: [] };
  }
}

async function writeDb(nextDb: DbShape): Promise<void> {
  await fs.mkdir(path.dirname(dbPath), { recursive: true });
  await fs.writeFile(dbPath, JSON.stringify(nextDb, null, 2), "utf-8");
}

function applyFilters(requests: Request[], filters?: RequestFilters): Request[] {
  if (!filters) return requests;
  let result = [...requests];

  if (filters.agentZOnly) {
    result = result.filter((req) => req.agentZ);
  }

  if (filters.needsAction) {
    result = result.filter((req) =>
      [
        "INTAKE_RECEIVED",
        "ASSESSMENT_DONE",
        "CONSULTATION_SENT",
        "CHANGES_SUBMITTED",
        "VERIFICATION_FAILED",
        "VERIFICATION_PASSED"
      ].includes(req.status)
    );
  }

  if (filters.verificationPassed) {
    result = result.filter((req) => req.verification.latestVerdict === "PASS");
  }

  if (filters.riskLevel) {
    result = result.filter((req) => req.riskLevel === filters.riskLevel);
  }

  if (filters.sort === "oldest") {
    result.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  } else {
    result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  return result;
}

export class LocalRepository implements Repository {
  async getAllRequests(filters?: RequestFilters): Promise<Request[]> {
    const db = await readDb();
    return applyFilters(db.requests, filters);
  }

  async getRequestById(requestId: string): Promise<Request | null> {
    const db = await readDb();
    return db.requests.find((req) => req.requestId === requestId) || null;
  }

  async getAuditEvents(requestId: string): Promise<AuditEvent[]> {
    const db = await readDb();
    return db.auditEvents
      .filter((event) => event.requestId === requestId)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  async getLatestSubmission(requestId: string): Promise<Submission | null> {
    const db = await readDb();
    const submissions = db.submissions.filter((s) => s.requestId === requestId);
    submissions.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
    return submissions[0] || null;
  }

  async createSubmission(submission: Submission): Promise<void> {
    const db = await readDb();
    db.submissions.push(submission);
    await writeDb(db);
  }

  async updateRequest(request: Request): Promise<void> {
    const db = await readDb();
    const idx = db.requests.findIndex((req) => req.requestId === request.requestId);
    if (idx === -1) {
      db.requests.push(request);
    } else {
      db.requests[idx] = request;
    }
    await writeDb(db);
  }

  async appendAuditEvent(event: AuditEvent): Promise<void> {
    const db = await readDb();
    db.auditEvents.push(event);
    await writeDb(db);
  }

  async replaceDb(nextDb: DbShape): Promise<void> {
    await writeDb(nextDb);
  }

  async getDb(): Promise<DbShape> {
    return readDb();
  }
}

export const repository = new LocalRepository();

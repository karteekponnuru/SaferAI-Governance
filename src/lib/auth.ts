import { headers } from "next/headers";
import type { Role } from "./types";

export type AuthContext = {
  role: Role;
  email: string;
};

const ROLE_HEADER = "x-user-role";
const EMAIL_HEADER = "x-user-email";

export function getAuthContextFromHeaders(pathname?: string): AuthContext {
  const h = headers();
  const rawRole = h.get(ROLE_HEADER) || "";
  const rawEmail = h.get(EMAIL_HEADER) || "";

  let role: Role | null = normalizeRole(rawRole);

  if (!role) {
    role = inferRoleFromPath(pathname || "");
  }

  return {
    role: role || "DEV",
    email: rawEmail || defaultEmailForRole(role || "DEV")
  };
}

export function getAuthContextFromRequest(req: Request): AuthContext {
  const rawRole = req.headers.get(ROLE_HEADER) || "";
  const rawEmail = req.headers.get(EMAIL_HEADER) || "";
  const role = normalizeRole(rawRole) || inferRoleFromPath(new URL(req.url).pathname) || "DEV";

  return {
    role,
    email: rawEmail || defaultEmailForRole(role)
  };
}

export function requireRole(role: Role, allowed: Role[]): void {
  if (!allowed.includes(role)) {
    throw new Error("FORBIDDEN");
  }
}

function normalizeRole(input: string): Role | null {
  const value = input.trim().toUpperCase();
  if (value === "SWAT" || value === "DEV" || value === "SYSTEM") {
    return value;
  }
  return null;
}

function inferRoleFromPath(pathname: string): Role | null {
  if (pathname.includes("/verify")) return "DEV";
  if (pathname.includes("/swat")) return "SWAT";
  if (pathname.includes("/swat-decision")) return "SWAT";
  if (pathname.includes("/submissions")) return "DEV";
  if (pathname.includes("/api/requests/seed")) return "SYSTEM";
  return null;
}

function defaultEmailForRole(role: Role): string {
  if (role === "SWAT") return "swat@amazon.com";
  if (role === "SYSTEM") return "system@amazon.com";
  return "dev@amazon.com";
}

import { headers } from "next/headers";

export function getBaseUrl() {
  try {
    const headersList = headers();
    const host = headersList.get("host");
    if (host) return `http://${host}`;
  } catch (e) {
    // headers() can fail in some contexts, fall back to env
  }
  
  // Prefer external API base if provided (static hosting scenario)
  if (process.env.NEXT_PUBLIC_API_BASE) {
    return process.env.NEXT_PUBLIC_API_BASE;
  }
  
  return process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
}

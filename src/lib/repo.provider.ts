import { repository as localRepository } from "@/lib/repo.local";
import { DynamoRepository } from "@/lib/repo.dynamo";
import type { Repository } from "@/lib/repo";

export function getRepository(): Repository {
  const provider = (process.env.REPO_PROVIDER || "local").toLowerCase();
  if (provider === "dynamo") {
    return new DynamoRepository();
  }
  return localRepository;
}

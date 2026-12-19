import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { IntakeStore, IntakeSubmission } from "./intake";

const STORE_KEY = "intake-store";
const DATA_DIR = join(process.cwd(), ".data");
const STORE_PATH = join(DATA_DIR, "intake.json");
const TOKEN_PATH = join(DATA_DIR, "intake-read-token");

type IntakeEnv = {
  INTAKE?: {
    get(key: string): Promise<string | null>;
    put(key: string, value: string): Promise<void>;
  };
  INTAKE_READ_TOKEN?: string;
};

function emptyStore(): IntakeStore {
  return { submissions: [] };
}

async function cloudflareEnv(): Promise<IntakeEnv | null> {
  try {
    const context = await getCloudflareContext({ async: true });
    return (context.env || {}) as IntakeEnv;
  } catch {
    return null;
  }
}

async function readFileStore(): Promise<IntakeStore> {
  try {
    const raw = await readFile(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as IntakeStore;
    return { submissions: Array.isArray(parsed.submissions) ? parsed.submissions : [] };
  } catch {
    return emptyStore();
  }
}

async function writeFileStore(store: IntakeStore) {
  await mkdir(dirname(STORE_PATH), { recursive: true });
  const tempPath = `${STORE_PATH}.${process.pid}.${Date.now()}.tmp`;
  await writeFile(tempPath, JSON.stringify(store, null, 2));
  await rename(tempPath, STORE_PATH);
}

export async function readIntakeStore(): Promise<IntakeStore> {
  const env = await cloudflareEnv();
  if (env?.INTAKE) {
    const raw = await env.INTAKE.get(STORE_KEY);
    if (!raw) return emptyStore();
    const parsed = JSON.parse(raw) as IntakeStore;
    return { submissions: Array.isArray(parsed.submissions) ? parsed.submissions : [] };
  }
  return readFileStore();
}

export async function writeIntakeStore(store: IntakeStore) {
  const env = await cloudflareEnv();
  if (env?.INTAKE) {
    await env.INTAKE.put(STORE_KEY, JSON.stringify(store));
    return;
  }
  await writeFileStore(store);
}

export async function saveSubmission(submission: IntakeSubmission) {
  const store = await readIntakeStore();
  store.submissions.push(submission);
  await writeIntakeStore(store);
  return submission;
}

export async function recordCall(intakeId: string, email: string, eventUri: string, inviteeUri: string) {
  const store = await readIntakeStore();
  const submission = store.submissions.find((item) => item.id === intakeId);
  if (!submission) return { error: "That intake record was not found.", status: 404 as const };
  if (submission.email !== email) return { error: "That email does not match this intake record.", status: 400 as const };
  submission.call = {
    bookedAt: new Date().toISOString(),
    eventUri,
    inviteeUri,
  };
  await writeIntakeStore(store);
  return { submission };
}

async function localReadToken() {
  try {
    const existing = (await readFile(TOKEN_PATH, "utf8")).trim();
    if (existing) return existing;
  } catch {
    // First local run creates the token file.
  }
  const token = [...crypto.getRandomValues(new Uint8Array(32))]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(TOKEN_PATH, `${token}\n`, { mode: 0o600 });
  return token;
}

export async function intakeReadToken() {
  const env = await cloudflareEnv();
  if (env?.INTAKE_READ_TOKEN) return env.INTAKE_READ_TOKEN.trim();
  if (env?.INTAKE) return "";
  return localReadToken();
}

export function bearerToken(request: Request) {
  const header = request.headers.get("authorization") || "";
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : "";
}

export function tokensMatch(left: string, right: string) {
  if (!left || !right || left.length !== right.length) return false;
  let diff = 0;
  for (let i = 0; i < left.length; i += 1) diff |= left.charCodeAt(i) ^ right.charCodeAt(i);
  return diff === 0;
}

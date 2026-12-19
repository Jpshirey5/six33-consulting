import { parseIntakeBody } from "@/lib/intake";
import {
  bearerToken,
  intakeReadToken,
  readIntakeStore,
  saveSubmission,
  tokensMatch,
} from "@/lib/intake-store";

async function readBody(request: Request) {
  const type = request.headers.get("content-type") || "";
  if (type.includes("application/json")) {
    return { body: (await request.json()) as Record<string, unknown>, form: false };
  }
  if (type.includes("application/x-www-form-urlencoded") || type.includes("multipart/form-data")) {
    const form = await request.formData();
    const body: Record<string, unknown> = {};
    for (const [key, value] of form.entries()) {
      if (typeof value === "string") body[key] = value;
    }
    return { body, form: true };
  }
  throw new Error("unsupported");
}

function formRedirect(request: Request, kind: string, ok: boolean, message?: string) {
  const path = kind === "worship" ? "/worship-leading" : "/book";
  const url = new URL(path, request.url);
  if (ok) url.searchParams.set("saved", "1");
  else if (message) url.searchParams.set("error", message);
  return Response.redirect(url, 303);
}

export async function POST(request: Request) {
  let body: Record<string, unknown> = {};
  let formPost = false;
  try {
    const parsedBody = await readBody(request);
    body = parsedBody.body;
    formPost = parsedBody.form;
  } catch {
    return Response.json({ error: "Please send the form again." }, { status: 400 });
  }

  const parsed = parseIntakeBody(body);
  const kind = body.kind === "worship" ? "worship" : "discovery";
  if ("honeypot" in parsed) {
    if (formPost) return formRedirect(request, kind, true);
    return Response.json({ ok: true, id: "ignored", firstName: "", email: "" });
  }
  if ("error" in parsed) {
    if (formPost) return formRedirect(request, kind, false, parsed.error);
    return Response.json({ error: parsed.error }, { status: 400 });
  }

  await intakeReadToken();
  const submission = await saveSubmission(parsed.submission);
  if (formPost) return formRedirect(request, submission.kind, true);
  return Response.json({
    ok: true,
    id: submission.id,
    firstName: submission.firstName,
    lastName: submission.lastName,
    email: submission.email,
  });
}

export async function GET(request: Request) {
  const expected = await intakeReadToken();
  if (!expected || !tokensMatch(bearerToken(request), expected)) {
    return Response.json({ error: "This intake list is private." }, { status: 401 });
  }
  const store = await readIntakeStore();
  return Response.json({
    submissions: store.submissions,
    count: store.submissions.length,
  });
}

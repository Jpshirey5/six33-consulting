import { parseCallBody } from "@/lib/intake";
import { recordCall } from "@/lib/intake-store";

export async function POST(request: Request) {
  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Please send the booking again." }, { status: 400 });
  }

  const parsed = parseCallBody(body);
  if ("error" in parsed) {
    return Response.json({ error: parsed.error }, { status: 400 });
  }

  const result = await recordCall(parsed.intakeId, parsed.email, parsed.eventUri, parsed.inviteeUri);
  if ("error" in result) {
    return Response.json({ error: result.error }, { status: result.status });
  }
  return Response.json({ ok: true, id: result.submission.id, call: result.submission.call });
}

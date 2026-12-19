export type IntakeKind = "discovery" | "worship";

export type IntakeCall = {
  bookedAt: string;
  eventUri: string;
  inviteeUri: string;
};

export type IntakeSubmission = {
  id: string;
  kind: IntakeKind;
  createdAt: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  church: string;
  role: string;
  attendance: string;
  stuck: string;
  city: string;
  state: string;
  date: string;
  serviceTimes: string;
  notes: string;
  call: IntakeCall | null;
};

export type IntakeStore = {
  submissions: IntakeSubmission[];
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value: unknown, max = 200) {
  return String(value ?? "").trim().slice(0, max);
}

export function normalizeEmail(value: unknown) {
  return text(value, 160).toLowerCase();
}

export function parseIntakeBody(body: Record<string, unknown>) {
  if (text(body.company_website, 80)) {
    return { honeypot: true as const };
  }

  const kind: IntakeKind = body.kind === "worship" ? "worship" : "discovery";
  const firstName = text(body.firstName, 80);
  const lastName = text(body.lastName, 80);
  const email = normalizeEmail(body.email);
  const church = text(body.church, 160);
  const stuck = text(body.stuck, 2000);
  const date = text(body.date, 40);

  if (!firstName || !lastName) return { error: "Please add your first and last name." };
  if (!EMAIL.test(email)) return { error: "Please add a valid email." };
  if (!church) return { error: "Please add your church or ministry." };
  if (kind === "discovery" && !stuck) return { error: "Please tell us what is most stuck right now." };
  if (kind === "worship" && !date) return { error: "Please add the date you have in mind." };

  const submission: IntakeSubmission = {
    id: crypto.randomUUID(),
    kind,
    createdAt: new Date().toISOString(),
    firstName,
    lastName,
    email,
    phone: text(body.phone, 40),
    church,
    role: text(body.role, 120),
    attendance: text(body.attendance, 80),
    stuck,
    city: text(body.city, 80),
    state: text(body.state, 40),
    date,
    serviceTimes: text(body.serviceTimes, 160),
    notes: text(body.notes, 2000),
    call: null,
  };

  return { submission };
}

export function parseCallBody(body: Record<string, unknown>) {
  const intakeId = text(body.intakeId, 80);
  const email = normalizeEmail(body.email);
  if (!intakeId) return { error: "Missing intake record." };
  if (!EMAIL.test(email)) return { error: "Please add a valid email." };
  return {
    intakeId,
    email,
    eventUri: text(body.eventUri, 300),
    inviteeUri: text(body.inviteeUri, 300),
  };
}

export function displayName(submission: Pick<IntakeSubmission, "firstName" | "lastName" | "email">) {
  return `${submission.firstName} ${submission.lastName}`.trim() || submission.email;
}

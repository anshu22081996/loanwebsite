import nodemailer from "nodemailer";

const nameMaxLength = 128;
const messageMaxLength = 1024;
const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const mobilePattern = /^[6-9]\d{9}$/;
const allowedPurposes = new Set([
  "Home Loan",
  "Car Loan",
  "Loan Against Property",
  "Personal Loan",
  "Business Loan",
  "Overdraft",
]);

type ContactPayload = {
  name?: unknown;
  mobile?: unknown;
  email?: unknown;
  purpose?: unknown;
  message?: unknown;
};

type ContactForm = {
  name: string;
  mobile: string;
  email: string;
  purpose: string;
  message: string;
};

type ContactFormErrors = Partial<Record<keyof ContactForm, string>>;

export const runtime = "nodejs";

const asString = (value: unknown) => (typeof value === "string" ? value.trim() : "");

const parseRequestPayload = async (request: Request) => {
  const contentType = request.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    return (await request.json()) as ContactPayload;
  }

  const formData = await request.formData();

  return {
    name: formData.get("name"),
    mobile: formData.get("mobile"),
    email: formData.get("email"),
    purpose: formData.get("purpose"),
    message: formData.get("message"),
  };
};

const validatePayload = (payload: ContactPayload) => {
  const form: ContactForm = {
    name: asString(payload.name),
    mobile: asString(payload.mobile),
    email: asString(payload.email),
    purpose: asString(payload.purpose),
    message: asString(payload.message),
  };
  const errors: ContactFormErrors = {};

  if (!form.name) {
    errors.name = "Please enter your name.";
  } else if (form.name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  } else if (form.name.length > nameMaxLength) {
    errors.name = `Name must be ${nameMaxLength} characters or less.`;
  }

  if (!form.mobile) {
    errors.mobile = "Please enter your mobile number.";
  } else if (!mobilePattern.test(form.mobile)) {
    errors.mobile = "Enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.";
  }

  if (!form.email) {
    errors.email = "Please enter your email address.";
  } else if (!emailPattern.test(form.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!form.purpose || !allowedPurposes.has(form.purpose)) {
    errors.purpose = "Please choose a valid loan purpose.";
  }

  if (form.message.length > messageMaxLength) {
    errors.message = `Message must be ${messageMaxLength} characters or less.`;
  }

  return { form, errors };
};

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = await parseRequestPayload(request);
  } catch {
    return Response.json({ message: "Invalid request body." }, { status: 400 });
  }

  const { form, errors } = validatePayload(payload);

  if (Object.keys(errors).length > 0) {
    return Response.json({ errors }, { status: 400 });
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const toEmail = process.env.CONTACT_TO_EMAIL ?? "anshuchy82@gmail.com";
  const fromEmail = process.env.SMTP_FROM_EMAIL ?? user;

  if (!host || !user || !pass || !fromEmail) {
    return Response.json(
      { message: "Email service is not configured yet." },
      { status: 500 },
    );
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass,
    },
  });

  await transporter.sendMail({
    from: `"Sky Housing Loan Website" <${fromEmail}>`,
    replyTo: form.email,
    to: toEmail,
    subject: `Loan enquiry - ${form.purpose}`,
    text: `Name: ${form.name}
Mobile: ${form.mobile}
Email: ${form.email}
Purpose: ${form.purpose}

Message:
${form.message || "No message provided."}`,
  });

  return Response.json({ message: "Enquiry sent successfully." });
}

import emailjs from "@emailjs/browser";

/**
 * EmailJS configuration — all values from .env
 *
 * Setup on emailjs.com:
 *  1. Add an Email Service (Gmail/Outlook/etc) → copy Service ID
 *  2. Create ONE template with these variable placeholders:
 *       {{to_email}}      — recipient (your inbox or the form sender, set per-call)
 *       {{subject}}       — email subject
 *       {{from_name}}     — sender's name / company name / applicant name
 *       {{from_email}}    — sender's email
 *       {{phone}}         — phone number (if applicable)
 *       {{message}}       — main message body (HTML allowed if template uses {{{message}}})
 *  3. Copy the Template ID
 *  4. Account → General → copy your Public Key
 */
const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const COMPANY_EMAIL = import.meta.env.VITE_CONTACT_EMAIL;

let initialised = false;
const ensureInit = () => {
  if (!PUBLIC_KEY) throw new Error("VITE_EMAILJS_PUBLIC_KEY is not set in .env");
  if (!initialised) {
    emailjs.init({ publicKey: PUBLIC_KEY });
    initialised = true;
  }
};

const sendTemplate = async (templateParams) => {
  ensureInit();
  if (!SERVICE_ID || !TEMPLATE_ID) {
    throw new Error("VITE_EMAILJS_SERVICE_ID / VITE_EMAILJS_TEMPLATE_ID not set in .env");
  }
  return emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams);
};

// ── Contact form ──────────────────────────────────────────────────────
// Sends ONE email to the company inbox containing all submitted details.
// (EmailJS free tier sends from your connected inbox — auto-reply to the
//  user can be configured separately as a 2nd template if desired.)
export async function sendContactEmail({ name, email, phone, subject, message }) {
  await sendTemplate({
    to_email:   COMPANY_EMAIL,
    subject:    `📬 Contact: ${subject} — from ${name}`,
    from_name:  name,
    from_email: email,
    phone:      phone || "—",
    message:
`New contact message received via Atithya website.

Name:    ${name}
Email:   ${email}
Phone:   ${phone || "—"}
Subject: ${subject}

Message:
${message}`,
  });
}

// ── Demo request ──────────────────────────────────────────────────────
export async function sendDemoEmail({ companyName, contactPerson, email, phone, propertyType, numberOfProperties, message }) {
  await sendTemplate({
    to_email:   COMPANY_EMAIL,
    subject:    `🆕 Demo Request — ${companyName}`,
    from_name:  contactPerson,
    from_email: email,
    phone,
    message:
`New demo request received via Atithya website.

Company:           ${companyName}
Contact Person:    ${contactPerson}
Email:             ${email}
Phone:             ${phone}
Property Type:     ${propertyType}
No. of Properties: ${numberOfProperties}

Additional Message:
${message || "—"}`,
  });
}

// ── Job application ───────────────────────────────────────────────────
export async function sendJobApplicationEmail({ name, email, phone, resumeUrl, coverLetter, jobTitle, department }) {
  await sendTemplate({
    to_email:   COMPANY_EMAIL,
    subject:    `👤 Application: ${jobTitle} — ${name}`,
    from_name:  name,
    from_email: email,
    phone,
    message:
`New job application received via Atithya careers page.

Position:    ${jobTitle}
Department:  ${department}
Applicant:   ${name}
Email:       ${email}
Phone:       ${phone}
Resume URL:  ${resumeUrl || "Not provided"}

Cover Letter / Message:
${coverLetter || "—"}`,
  });
}

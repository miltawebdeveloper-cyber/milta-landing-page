/**
 * The handler for the site's two forms, shared by the two ways the site runs:
 * - the Node server (server/server.js, npm start), and
 * - Vercel (api/contact.js, a Vercel Function at /api/contact).
 *
 * The estimate form: every field. A price structure request ("See Your Price Structure" in
 * the industry picker, sent with formType "price-structure"): only an email address and the
 * industry chosen.
 *
 * It checks each one and emails it to the Milta team through Brevo: template #11, with the
 * same recipients and payload as the main website (milta-web/server/server.js). The
 * settings are environment variables (see .env.example), read on every request, so they
 * can come from .env, from the host, or from Vercel's Environment Variables.
 */

/** Brevo settings, from the environment. */
function brevoSettings() {
  const env = process.env;
  return {
    apiKey: env.BREVO_API_KEY || '',
    apiUrl: env.BREVO_API_URL || 'https://api.brevo.com/v3/smtp/email',
    senderEmail: env.BREVO_SENDER_EMAIL || 'info@miltafs.com', // must be a verified sender
    templateId: Number(env.BREVO_CONTACT_TEMPLATE_ID || 11),
    // Price structure requests' own template; when not set they use the contact template.
    priceTemplateId: Number(env.BREVO_PRICE_TEMPLATE_ID) || null,
    to: (env.BREVO_CONTACT_TO_EMAILS || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    toName: env.BREVO_CONTACT_TO_NAME || 'Team',
  };
}

/* ---------- Spam limit: 5 messages per 15 minutes per visitor -------------------------- */
// Like the main website's contactLimiter. On Vercel each running copy of the function keeps
// its own count, so there the limit is a best effort.
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  // Forget visitors with nothing recent, so the list never grows without end.
  if (hits.size > 500) {
    for (const [key, times] of hits) if (!times.some((t) => now - t < RATE_WINDOW_MS)) hits.delete(key);
  }
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  const limited = recent.length >= RATE_MAX;
  if (!limited) recent.push(now);
  hits.set(ip, recent);
  return limited;
}

/* ---------- Checks: the same rules as the form in the browser -------------------------- */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const text = (value) => (typeof value === 'string' ? value.trim() : '');

/** Every field required except Last name. Returns the first problem, or null. */
function checkForm(form) {
  if (!form.email || form.email.length > 254 || !EMAIL_RE.test(form.email)) return 'Please enter a valid email address.';
  if (!form.firstName) return 'First name is required';
  if (!form.companyName) return 'Company name is required';
  if (!form.phoneNumber) return 'Contact number is required';
  if (!/^\d{10,15}$/.test(form.phoneNumber)) return 'Enter a valid contact number (10-15 digits)';
  if (!form.howDidYouFind) return 'Please let us know how you found us';
  if (!form.serviceInterest) return 'Please select a service';
  if (!form.message) return 'Please share your requirement';
  for (const [key, value] of Object.entries(form)) {
    if (value.length > (key === 'message' ? 5000 : 200)) return `The ${key} field is too long.`;
  }
  return null;
}

/** A price structure request: a valid email address and the industry. Returns the problem, or null. */
function checkPriceRequest(request) {
  if (!request.email || request.email.length > 254 || !EMAIL_RE.test(request.email)) {
    return 'Please enter a valid email address.';
  }
  if (!request.industry) return 'Please choose your industry.';
  if (request.industry.length > 200) return 'The industry field is too long.';
  return null;
}

/* ---------- The emails ----------------------------------------------------------------- */
/** The estimate form's email: sent showing the visitor's name; Reply goes to them. */
function contactEmail(form) {
  const fullName = `${form.firstName} ${form.lastName}`.trim() || 'User';
  return {
    senderName: `${fullName} (Landing Page)`,
    replyTo: { email: form.email, name: fullName },
    // The names template #11 reads as {{ params.xxx }}.
    params: {
      form_type: 'contact',
      first_name: form.firstName,
      last_name: form.lastName,
      company_name: form.companyName,
      email: form.email,
      phone_number: form.phoneNumber,
      how_did_you_find: form.howDidYouFind,
      service_interest: form.serviceInterest,
      message: form.message,
    },
  };
}

/**
 * A price structure request's email. Its own template (BREVO_PRICE_TEMPLATE_ID) when one is
 * set, which can show {{ params.email }} and {{ params.industry }}. Otherwise the enquiry
 * template: there it is sent as form_type "contact", so the template shows the email, service
 * and message lines as it does for an enquiry (the other lines are left empty), and the
 * sender name tells the two apart.
 */
function priceRequestEmail(request, brevo) {
  const ownTemplate = Boolean(brevo.priceTemplateId);
  return {
    templateId: ownTemplate ? brevo.priceTemplateId : brevo.templateId,
    senderName: 'Price Structure Request (Landing Page)',
    replyTo: { email: request.email },
    params: {
      form_type: ownTemplate ? 'price-structure' : 'contact',
      email: request.email,
      industry: request.industry,
      service_interest: `Price structure: ${request.industry}`,
      message:
        `Asked to see the price structure for ${request.industry} ("See Your Price Structure" ` +
        'on the landing page). Only the email address was given.',
    },
  };
}

/* ---------- Brevo ---------------------------------------------------------------------- */
async function sendBrevoEmail(brevo, { templateId, senderName, replyTo, params }) {
  const payload = {
    to: brevo.to.map((email) => ({ email, name: brevo.toName })),
    templateId: templateId ?? brevo.templateId,
    // Sent from the verified address, showing who it is from and that it came from this page.
    sender: { email: brevo.senderEmail, name: senderName },
    // "Reply" in the inbox goes straight to the visitor.
    replyTo,
    params,
  };

  const response = await fetch(brevo.apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'api-key': brevo.apiKey },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error(`Brevo API Error: ${response.status} ${await response.text()}`);
  return response.json().catch(() => ({}));
}

const FAILED = 'Could not deliver your message. Please try again.';

/**
 * A short code saying why the email was not sent, added to the failure reply as `reason` so
 * the cause shows in the browser console (and in the host's logs). It names the problem
 * only, never a key, an address or Brevo's own message.
 */
function brevoReason(err) {
  const m = String(err?.message || '');
  if (err?.name === 'TimeoutError' || /timed? ?out|aborted/i.test(m)) return 'brevo-no-answer';
  if (/IP address/i.test(m)) return 'brevo-ip-not-authorised';
  if (/key not found|api[- ]?key/i.test(m)) return 'brevo-key-rejected';
  if (/sender/i.test(m)) return 'brevo-sender-not-verified';
  if (/template/i.test(m)) return 'brevo-template-problem';
  const status = m.match(/Brevo API Error: (\d{3})/)?.[1];
  return status ? `brevo-${status}` : 'brevo-unreachable';
}

/**
 * Handles one enquiry: `body` is the form's JSON, `ip` the visitor's address. Returns the
 * reply to send, { status, body }: { success: true }, or { error: '<text for the visitor>' },
 * with a `reason` code as well when the email could not be sent.
 */
export async function processContact(body, ip) {
  if (rateLimited(ip)) {
    return { status: 429, body: { error: 'Too many messages from this connection. Please try again in a few minutes.' } };
  }
  if (!body || typeof body !== 'object') return { status: 400, body: { error: 'Invalid JSON' } };

  // The hidden trap field: people leave it empty. A bot that fills it is told "sent".
  if (text(body.website)) return { status: 200, body: { success: true } };

  // A price structure request carries only an email address and the industry; anything else
  // is the estimate form.
  const isPriceRequest = text(body.formType) === 'price-structure';
  const brevo = brevoSettings();
  let problem;
  let outgoing; // the email to the team
  if (isPriceRequest) {
    const request = { email: text(body.email), industry: text(body.industry) };
    problem = checkPriceRequest(request);
    outgoing = priceRequestEmail(request, brevo);
  } else {
    const form = {
      firstName: text(body.firstName),
      lastName: text(body.lastName),
      companyName: text(body.companyName),
      email: text(body.email),
      phoneNumber: text(body.phoneNumber),
      howDidYouFind: text(body.howDidYouFind),
      serviceInterest: text(body.serviceInterest),
      message: text(body.message),
    };
    problem = checkForm(form);
    outgoing = contactEmail(form);
  }
  if (problem) return { status: 400, body: { error: problem } };

  const missing = [!brevo.apiKey && 'BREVO_API_KEY', !brevo.to.length && 'BREVO_CONTACT_TO_EMAILS'].filter(Boolean);
  if (missing.length) {
    console.error(`Contact form: ${missing.join(' and ')} not set.`);
    return { status: 500, body: { error: FAILED, reason: `settings-missing: ${missing.join(', ')}` } };
  }

  try {
    const result = await sendBrevoEmail(brevo, outgoing);
    console.log(isPriceRequest ? 'Price structure request sent:' : 'Contact email sent:', result.messageId || result);
    return { status: 200, body: { success: true } };
  } catch (err) {
    // The email is the only record of the enquiry, so a failed send must not report success.
    console.error('Brevo contact email send error:', err.message);
    return { status: 500, body: { error: FAILED, reason: brevoReason(err) } };
  }
}

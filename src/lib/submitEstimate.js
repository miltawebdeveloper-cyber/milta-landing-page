import { closing } from '../data/content';

/**
 * The estimate form (its button reads "Start Free Trial Task"): checks the answers in the
 * browser, then posts them to /api/contact: on Vercel the function api/contact.js, elsewhere
 * the site's own Node server (server/server.js). Both send them through Brevo (email
 * template #11) to the Milta team. The Brevo key never reaches the browser.
 * Same fields, rules and messages as the main website's contact form.
 *
 * While developing (npm run dev / preview) Vite answers /api/contact itself and sends
 * nothing: see vite.config.js.
 */
const ENDPOINT = 'api/contact';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\d{10,15}$/;

/** Contact number: digits only, at most 15 (a pasted "+1 (555) 010-9999" becomes digits). */
export const digitsOnly = (value) => value.replace(/\D/g, '').slice(0, 15);

/** Returns { fieldName: message } for every field that needs fixing; empty when all is well. */
export function validateEstimate(v) {
  const m = closing.errors;
  const errors = {};
  if (!v.firstName.trim()) errors.firstName = m.firstName;
  if (!v.companyName.trim()) errors.companyName = m.companyName;
  if (!v.contactNumber.trim()) errors.contactNumber = m.contactNumber;
  else if (!PHONE_RE.test(v.contactNumber.trim())) errors.contactNumber = m.contactNumberInvalid;
  if (!v.email.trim()) errors.email = m.email;
  else if (!EMAIL_RE.test(v.email.trim())) errors.email = m.emailInvalid;
  if (!v.howDidYouFind) errors.howDidYouFind = m.howDidYouFind;
  if (!v.serviceInterest) errors.serviceInterest = m.serviceInterest;
  if (!v.requirement.trim()) errors.requirement = m.requirement;
  return errors;
}

/**
 * Sends the form. Throws when it was not delivered; `error.message` is then the server's
 * own explanation when it gave one (e.g. too many messages), or the general failure line.
 */
export async function submitEstimate(v) {
  let response;
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        firstName: v.firstName.trim(),
        lastName: v.lastName.trim(),
        companyName: v.companyName.trim(),
        email: v.email.trim(),
        phoneNumber: v.contactNumber.trim(),
        howDidYouFind: v.howDidYouFind,
        serviceInterest: v.serviceInterest,
        message: v.requirement.trim(),
        website: v.website || '', // hidden trap field: people leave it empty, spam bots fill it
      }),
    });
  } catch (err) {
    console.error('Estimate form not sent: no answer from', ENDPOINT, err);
    throw new Error(closing.failed);
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok || data.error || !data.success) {
    // Only the form's own server (server/server.js) writes messages for visitors, always as
    // text. Anything else, such as a hosting service's own error object when /api/contact is
    // not set up there, gets the general failure line; the details go to the browser console.
    // e.g. "Estimate form not sent: 500 settings-missing: BREVO_API_KEY https://…/api/contact"
    console.error('Estimate form not sent:', response.status, data.reason || '', response.url, data);
    const message = typeof data.error === 'string' && data.error.trim() ? data.error : closing.failed;
    throw new Error(message);
  }
  return data;
}

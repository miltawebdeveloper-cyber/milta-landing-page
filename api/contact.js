/**
 * Vercel Function: POST /api/contact, the estimate form's endpoint when the site is hosted on
 * Vercel (Vercel serves dist/ itself, and runs the files in this api/ folder as functions).
 * The checks, the spam limit and the Brevo email are in server/contact.js, shared with the
 * Node server (server/server.js).
 *
 * Needs, in Vercel: Project, Settings, Environment Variables (the same names as .env.example):
 *   BREVO_API_KEY, BREVO_CONTACT_TO_EMAILS, and optionally BREVO_SENDER_EMAIL,
 *   BREVO_CONTACT_TEMPLATE_ID and BREVO_CONTACT_TO_NAME. Redeploy after adding them.
 */
import { processContact } from '../server/contact.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Vercel reads a JSON body itself; reading it throws when the JSON is broken.
  let body;
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body;
  } catch {
    return res.status(400).json({ error: 'Invalid JSON' });
  }

  // Vercel puts the visitor's own address first in X-Forwarded-For.
  const ip =
    String(req.headers['x-forwarded-for'] || '')
      .split(',')[0]
      .trim() ||
    req.socket?.remoteAddress ||
    'unknown';

  const reply = await processContact(body, ip);
  return res.status(reply.status).json(reply.body);
}

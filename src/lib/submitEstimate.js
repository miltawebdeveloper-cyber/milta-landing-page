/**
 * Called when someone sends the "Get a Free Estimate" form.
 *
 * NOT CONNECTED YET: nothing is sent anywhere. The visitor just moves on to the
 * thank-you page. Connect your CRM, email service or form backend here, e.g.:
 *
 *   const res = await fetch('https://your-form-endpoint', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify(data),
 *   });
 *   if (!res.ok) throw new Error('Request failed');
 *
 * @param {{ name: string, email: string, phone: string, need: string }} data
 */
export async function submitEstimate(data) {
  return data;
}

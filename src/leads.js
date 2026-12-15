/**
 * Sends an application or counselling request.
 * Not connected yet: set VITE_LEADS_ENDPOINT in .env (e.g. a Google Apps Script,
 * Formspree or CRM webhook URL) and the form will POST JSON to it.
 */
export async function submitLead(data) {
  const url = import.meta.env.VITE_LEADS_ENDPOINT;
  if (!url) return { ok: false, reason: 'not-configured' };
  try {
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    return { ok: res.ok };
  } catch {
    return { ok: false, reason: 'network' };
  }
}

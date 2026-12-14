export const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/planwithmalik@gmail.com';

export async function sendFormSubmitEmail(subject: string, fields: Record<string, unknown>) {
  const payload = {
    ...Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, value == null ? '' : String(value)])),
    _subject: subject,
    _template: 'table',
    _captcha: 'true',
  };

  const response = await fetch(FORMSUBMIT_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) throw new Error(`Email service returned HTTP ${response.status}`);
  const result = await response.json();
  if (result.success !== 'true' && result.success !== true) {
    throw new Error(result.message || 'Email service did not accept the submission');
  }
  return result;
}

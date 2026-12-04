const MAX_BODY_BYTES = 4096;
const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });

async function readPayload(request) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error('invalid');
  let length = 0;
  const chunks = [];
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > MAX_BODY_BYTES) { await reader.cancel(); throw new Error('oversized'); }
      chunks.push(value);
    }
    const bytes = new Uint8Array(length);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    return JSON.parse(new TextDecoder().decode(bytes));
  } finally { reader.releaseLock(); }
}

export async function handleContact(request, saveRecord) {
  if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST', 'Cache-Control': 'no-store' } });
  const origin = request.headers.get('Origin');
  if ((origin && origin !== new URL(request.url).origin) || request.headers.get('Sec-Fetch-Site') === 'cross-site') return reply(403, { ok: false, error: 'origin' });
  if (!request.headers.get('Content-Type')?.toLowerCase().startsWith('application/json')) return reply(415, { ok: false, error: 'content_type' });
  let input;
  try { input = await readPayload(request); }
  catch (error) { return reply(error.message === 'oversized' ? 413 : 400, { ok: false, error: 'invalid_input' }); }
  if (!input || typeof input !== 'object' || Array.isArray(input)) return reply(400, { ok: false, error: 'invalid_input' });
  const name = typeof input.name === 'string' ? input.name.trim().normalize('NFC') : '';
  const email = typeof input.email === 'string' ? input.email.trim() : '';
  const inquiry = typeof input.inquiry === 'string' ? input.inquiry.trim().normalize('NFC').replace(/\r\n?/g, '\n') : '';
  // Enquiries are multiline; allow ordinary line breaks and tabs, but no other control characters.
  const invalidInquiryControl = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(inquiry);
  if (!name || name.length > 80 || !inquiry || inquiry.length > 500 || /[\u0000-\u001f\u007f]/.test(name) || /[\u0000-\u001f\u007f]/.test(email) || invalidInquiryControl || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(input.id || '') || !['zh','en'].includes(input.locale)) return reply(400, { ok: false, error: 'invalid_input' });
  const record = { id: input.id, name, email, inquiry, locale: input.locale, created_at: new Date().toISOString() };
  try {
    await saveRecord(record);
    return reply(201, { ok: true });
  } catch {
    console.error('Contact storage unavailable');
    return reply(503, { ok: false, error: 'unavailable' });
  }
}

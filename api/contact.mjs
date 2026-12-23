// Runs on the server (Vercel), never in the browser, so the Resend key stays private.
// Settings come from environment variables; see .env.example.

const LIMITS = { name: 100, email: 254, message: 5000 };
const EMAIL = /^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]{2,}$/;

// At most 5 messages per visitor every 10 minutes. Each server instance keeps its
// own count, so this slows abuse down rather than fully stopping it.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map();

function tooMany(ip) {
  const now = Date.now();
  for (const [key, times] of recent) {
    if (now - times.at(-1) > WINDOW_MS) recent.delete(key);
  }
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(ip, [...times, now]);
  return false;
}

const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

async function sendEmail(email) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(email),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Resend answered ${res.status}: ${await res.text()}`);
}

export async function POST(request) {
  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL) {
    console.error('Contact form: an environment variable is missing. See .env.example.');
    return reply(500, { error: 'The contact form is not set up yet.' });
  }

  // Only accept the form on this website
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) {
    return reply(403, { error: 'This request was not allowed.' });
  }

  let data;
  try { data = await request.json(); } catch { data = null; }
  if (!data || typeof data !== 'object') return reply(400, { error: 'The form could not be read.' });

  // People never see the "website" field, but bots fill it in. Pretend it worked.
  if (data.website) return reply(200, { ok: true, confirmed: true });

  const text = (v) => (typeof v === 'string' ? v.trim() : '');
  const name = text(data.name).replace(/\p{Cc}+/gu, ' ');
  const email = text(data.email);
  const message = text(data.message);
  if (!name || name.length > LIMITS.name) return reply(400, { error: 'Please enter your name.' });
  if (email.length > LIMITS.email || !EMAIL.test(email)) return reply(400, { error: 'Please enter a valid email address.' });
  if (!message || message.length > LIMITS.message) return reply(400, { error: `Please enter a message of up to ${LIMITS.message} characters.` });

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (tooMany(ip)) return reply(429, { error: 'Too many messages. Please try again in a few minutes.' });

  // 1. The message to you. Pressing Reply in your inbox answers the visitor.
  try {
    await sendEmail({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      reply_to: email,
      subject: `Portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
  } catch (error) {
    console.error('Contact form: message not sent.', error);
    return reply(502, { error: 'Your message could not be sent.' });
  }

  // 2. The confirmation to the visitor. It repeats nothing they typed, so nobody
  //    can use this form to send their own text to a stranger's inbox.
  try {
    await sendEmail({
      from: CONTACT_FROM_EMAIL,
      to: email,
      reply_to: CONTACT_TO_EMAIL,
      subject: 'I got your message',
      text: "Hi,\n\nThanks for getting in touch through my portfolio. Your message has arrived and I'll reply as soon as I can.\n\nIf you didn't send a message, you can ignore this email.",
    });
  } catch (error) {
    console.error('Contact form: confirmation not sent.', error);
    return reply(200, { ok: true, confirmed: false }); // the message itself did arrive
  }
  return reply(200, { ok: true, confirmed: true });
}

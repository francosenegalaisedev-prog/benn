interface Req {
  method?: string;
  body?: {
    subject?: string;
    message?: string;
    replyTo?: string;
  };
}

interface Res {
  status: (code: number) => Res;
  json: (data: unknown) => void;
}

export default async function handler(req: Req, res: Res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.SENDER_EMAIL || 'contact@lafrancosenegalaise.com';
  const senderName = process.env.SENDER_NAME || 'benn';
  const toEmail = process.env.CONTACT_TO || 'contact@lafrancosenegalaise.com';

  if (!apiKey) {
    return res.status(500).json({ ok: false, error: 'BREVO_API_KEY manquante' });
  }

  const { subject = 'Demande depuis benn.sn', message = '', replyTo } = req.body || {};
  if (!message.trim()) {
    return res.status(400).json({ ok: false, error: 'Message vide' });
  }

  const payload: Record<string, unknown> = {
    sender: { name: senderName, email: senderEmail },
    to: [{ email: toEmail }],
    subject: subject.startsWith('[benn]') ? subject : `[benn] ${subject}`,
    textContent: message,
  };

  if (replyTo && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(replyTo)) {
    payload.replyTo = { email: replyTo };
  }

  const r = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': apiKey,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!r.ok) {
    const detail = await r.text();
    return res.status(502).json({ ok: false, error: detail });
  }

  return res.status(200).json({ ok: true });
}

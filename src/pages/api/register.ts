import type { NextApiRequest, NextApiResponse } from 'next';

// The legacy route is deliberately disabled in the seed stage.
// No storage, forwarding, logging of request content or confirmation email.
export const config = { api: { bodyParser: false } };

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('Cache-Control', 'no-store');
  return res.status(410).json({ error: 'Medlemsregistreringen är stängd. Se /bli-medlem för information om initiativet.' });
}

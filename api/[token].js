
export const config = { runtime: 'edge' };

const WEBINAR_URL = 'https://dein-beauty-kurs.de/fachdozentin-werden';
const SUPABASE_URL = 'https://snizvhrphnzevpumqguc.supabase.co';

export default async function handler(req) {
  const url = new URL(req.url);
  const token = url.pathname.split('/').filter(Boolean).pop();

  if (!token) {
    return Response.redirect(WEBINAR_URL, 302);
  }

  const redirectUrl = `${WEBINAR_URL}?ref=${encodeURIComponent(token)}`;

  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  fetch(`${SUPABASE_URL}/rest/v1/rpc/track_sms_click`, {
    method: 'POST',
    headers: {
      'apikey': serviceKey,
      'Authorization': `Bearer ${serviceKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      p_tracking_token: token,
    }),
  }).catch(() => {});

  return new Response(null, {
    status: 302,
    headers: { Location: redirectUrl },
  });
}

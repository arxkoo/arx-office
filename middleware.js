// Password gate. Vercel runs this before it sends any file, so nothing is served without a valid sign-in.
// The password is the SITE_PASSWORD environment variable in the Vercel project. Never write it in this repo.
// If it is missing or shorter than 12 characters, the site stays closed.

const COOKIE = '__Host-arx_office';
const DAYS = 30;
const MIN = 12;
const enc = new TextEncoder();

const hmac = async (key, text) => {
  const k = await crypto.subtle.importKey('raw', enc.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(text)));
};
const hex = (b) => [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
// both sides are always the same length here, and every character is compared
const same = (a, b) => {
  let d = a.length ^ b.length;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i % b.length);
  return d === 0;
};
// changing the password changes every signature, which signs everyone out
const sign = async (pw, until) => hex(await hmac(pw, `arx-office session ${until}`));

const signedIn = async (request, pw) => {
  const raw = (request.headers.get('cookie') || '').split(/;\s*/).find((c) => c.startsWith(COOKIE + '='));
  const m = raw && /^(\d{10,11})\.([0-9a-f]{64})$/.exec(raw.slice(COOKIE.length + 1));
  return !!m && Number(m[1]) > Date.now() / 1000 && same(m[2], await sign(pw, m[1]));
};

const page = (status, note, form = true) =>
  new Response(
    `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#0b0b0c"><title>Sign in</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&display=swap">
<style>*{box-sizing:border-box}html,body{height:100%;margin:0;background:#0b0b0c}body{display:grid;place-items:center;padding:24px;color:#f6f6f4;color-scheme:dark;font:500 16px/1.45 "Chakra Petch",ui-sans-serif,system-ui,sans-serif}
main{width:100%;max-width:340px}h1{font-size:30px;line-height:1.1;margin:0 0 8px}p{margin:0 0 22px;color:#c9c9c6}label{display:block;font-weight:600;margin-bottom:6px}
input{width:100%;height:50px;padding:0 14px;font:inherit;font-size:17px;color:#0b0b0c;background:#f6f6f4;border:0;border-radius:0}button{width:100%;height:50px;margin-top:12px;font:inherit;font-size:17px;font-weight:700;color:#f6f6f4;background:none;border:2px solid #f6f6f4;cursor:pointer}button:hover{background:#f6f6f4;color:#0b0b0c}
:focus-visible{outline:3px solid #7db4ff;outline-offset:2px}.e{color:#ffb4a8;margin:12px 0 0}</style></head><body><main><h1>Private preview</h1>${
      form
        ? `<p>Enter the team password to continue.</p><form method="post"><label for="p">Password</label><input id="p" name="password" type="password" autocomplete="current-password" required autofocus maxlength="200"${note ? ' aria-describedby="e" aria-invalid="true"' : ''}><button>Continue</button>${note ? `<p class="e" id="e" role="alert">${note}</p>` : ''}</form>`
        : `<p>${note}</p>`
    }</main></body></html>`,
    {
      status,
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'no-store',
        'x-robots-tag': 'noindex, nofollow',
        'x-frame-options': 'DENY',
        'referrer-policy': 'no-referrer',
        'content-security-policy': "default-src 'none'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
      },
    },
  );

export default async function middleware(request) {
  const pw = process.env.SITE_PASSWORD || '';
  if (pw.length < MIN) return page(503, 'This site is closed until its password is set.', false);
  const url = new URL(request.url);

  if (url.pathname === '/logout') {
    return new Response(null, { status: 303, headers: { location: '/', 'cache-control': 'no-store', 'set-cookie': `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax` } });
  }

  if (request.method === 'POST') {
    let given = '';
    try { given = String((await request.formData()).get('password') || '').slice(0, 200) } catch {}
    // compare signatures, not the words themselves, so timing gives nothing away
    if (!same(hex(await hmac('compare', given)), hex(await hmac('compare', pw)))) {
      await new Promise((r) => setTimeout(r, 1000));
      return page(401, 'That password is not right. Try again.');
    }
    const until = Math.floor(Date.now() / 1000) + DAYS * 86400;
    return new Response(null, { status: 303, headers: { location: '/', 'cache-control': 'no-store', 'set-cookie': `${COOKIE}=${until}.${await sign(pw, until)}; Path=/; Max-Age=${DAYS * 86400}; HttpOnly; Secure; SameSite=Lax` } });
  }

  if (await signedIn(request, pw)) {
    // carry on to the file
    return new Response(null, { headers: { 'x-middleware-next': '1', 'cache-control': 'private, max-age=0, must-revalidate', 'x-robots-tag': 'noindex, nofollow' } });
  }
  return page(401, '');
}

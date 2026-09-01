interface Env {
  DECK_ACCESS_KEY?: string;
}

// Default secret key (can also be overridden in Cloudflare Pages Dashboard -> Settings -> Environment variables)
const DEFAULT_SECRET = 'ob-deck-9xK7-mP2w-Q4zv';
const COOKIE_NAME = 'oblivity_deck_auth';

export const onRequest: PagesFunction<Env> = async (context) => {
  const { request, env, next } = context;
  const url = new URL(request.url);
  const secretKey = env.DECK_ACCESS_KEY || DEFAULT_SECRET;

  // 1. Auto-unlock if secret is in URL query parameter (?key=... or ?pass=...)
  const queryKey = url.searchParams.get('key') || url.searchParams.get('pass');
  if (queryKey === secretKey) {
    url.searchParams.delete('key');
    url.searchParams.delete('pass');

    const response = await next();
    const newResponse = new Response(response.body, response);

    // Set 30-day auth cookie and anti-SEO header
    newResponse.headers.append(
      'Set-Cookie',
      `${COOKIE_NAME}=${secretKey}; Path=/; Max-Age=2592000; Secure; HttpOnly; SameSite=Lax`
    );
    newResponse.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
    return newResponse;
  }

  // 2. Check for valid existing cookie
  const cookieHeader = request.headers.get('Cookie') || '';
  const cookies = Object.fromEntries(
    cookieHeader.split(';').map((c) => {
      const [k, ...v] = c.trim().split('=');
      return [k, v.join('=')];
    })
  );

  if (cookies[COOKIE_NAME] === secretKey) {
    const response = await next();
    const newResponse = new Response(response.body, response);
    newResponse.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
    return newResponse;
  }

  // 3. Handle password form POST submission
  let isError = false;
  if (request.method === 'POST') {
    try {
      const formData = await request.formData();
      const enteredPassword = formData.get('password');
      if (enteredPassword === secretKey) {
        return new Response(null, {
          status: 302,
          headers: {
            Location: url.pathname,
            'Set-Cookie': `${COOKIE_NAME}=${secretKey}; Path=/; Max-Age=2592000; Secure; HttpOnly; SameSite=Lax`,
            'X-Robots-Tag': 'noindex, nofollow, noarchive',
          },
        });
      }
      isError = true;
    } catch {
      isError = true;
    }
  }

  // 4. Render sleek Oblivity dark lock screen
  return new Response(renderLockScreen(isError), {
    status: 401,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
    },
  });
};

function renderLockScreen(hasError: boolean) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, nofollow, noarchive" />
  <title>Oblivity Deck - Access Restricted</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
    body { background: #08080c; color: #f3f4f6; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 20px; }
    .card { background: #12121a; border: 1px solid #232332; border-radius: 16px; padding: 40px; max-width: 420px; width: 100%; box-shadow: 0 20px 50px rgba(0,0,0,0.6); text-align: center; }
    .badge { display: inline-block; background: rgba(255, 59, 92, 0.1); color: #ff3b5c; border: 1px solid rgba(255, 59, 92, 0.3); font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; padding: 4px 12px; border-radius: 999px; margin-bottom: 20px; }
    h1 { font-size: 24px; font-weight: 800; margin-bottom: 8px; color: #ffffff; }
    p { font-size: 14px; color: #8a8a9e; margin-bottom: 24px; line-height: 1.5; }
    input { width: 100%; background: #181824; border: 1px solid ${hasError ? '#ef4444' : '#2b2b3d'}; color: #ffffff; border-radius: 10px; padding: 14px 16px; font-size: 15px; margin-bottom: 12px; outline: none; transition: border-color 0.2s; }
    input:focus { border-color: #ff3b5c; }
    button { width: 100%; background: #ff3b5c; color: #ffffff; border: none; border-radius: 10px; padding: 14px; font-size: 15px; font-weight: 700; cursor: pointer; transition: opacity 0.2s, transform 0.1s; }
    button:hover { opacity: 0.92; }
    button:active { transform: scale(0.98); }
    .error { color: #ef4444; font-size: 13px; margin-bottom: 14px; font-weight: 500; }
  </style>
</head>
<body>
  <div class="card">
    <div class="badge">Protected Presentation</div>
    <h1>Oblivity Deck</h1>
    <p>Please enter your access key to view the presentation.</p>
    ${hasError ? '<div class="error">Incorrect access key. Please try again.</div>' : ''}
    <form method="POST">
      <input type="password" name="password" placeholder="Enter Access Key..." autofocus required />
      <button type="submit">Unlock Presentation</button>
    </form>
  </div>
</body>
</html>`;
}

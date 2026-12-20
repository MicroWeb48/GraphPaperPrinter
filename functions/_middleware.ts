// Cloudflare Pages edge middleware:
// 1. 301 redirect www.graph-paper-printer.com -> graph-paper-printer.com
// 2. Add X-Robots-Tag: noindex ONLY to *.pages.dev preview/staging domains
export async function onRequest(context: {
  request: Request;
  next: () => Promise<Response>;
}): Promise<Response> {
  const url = new URL(context.request.url);

  if (url.hostname === 'www.graph-paper-printer.com') {
    url.hostname = 'graph-paper-printer.com';
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }

  const response = await context.next();

  // Apply noindex ONLY if accessing via *.pages.dev (including preview subdomains)
  if (url.hostname.endsWith('.pages.dev')) {
    // Clone response so headers are mutable
    const newResponse = new Response(response.body, response);
    newResponse.headers.set('X-Robots-Tag', 'noindex');
    return newResponse;
  }

  return response;
}

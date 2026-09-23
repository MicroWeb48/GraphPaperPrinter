// Cloudflare Pages edge middleware to add X-Robots-Tag: noindex ONLY to *.pages.dev domains
export async function onRequest(context: {
  request: Request;
  next: () => Promise<Response>;
}): Promise<Response> {
  const response = await context.next();
  const url = new URL(context.request.url);

  // Apply noindex ONLY if accessing via *.pages.dev (including preview subdomains)
  if (url.hostname.endsWith('.pages.dev')) {
    // Clone response so headers are mutable
    const newResponse = new Response(response.body, response);
    newResponse.headers.set('X-Robots-Tag', 'noindex');
    return newResponse;
  }

  return response;
}

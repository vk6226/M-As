import { handleDataRequest } from '../server/upstreams.mjs';

export const handler = async (event) => {
  const method = event.requestContext?.http?.method ?? event.httpMethod ?? 'GET';
  if (method !== 'GET') return { statusCode: 405, body: 'Method not allowed' };
  const out = await handleDataRequest(event.rawPath ?? event.path ?? '', event.rawQueryString ?? '');
  if (!out) return { statusCode: 404, body: 'Not found' };
  return {
    statusCode: out.status,
    headers: { 'Content-Type': out.type, 'Cache-Control': out.status < 400 && out.ttl ? `public, max-age=${out.ttl}` : 'no-store' },
    body: out.body,
  };
};

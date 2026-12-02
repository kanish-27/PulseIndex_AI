import handleRequest from '../server.js';

export default async function handler(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const apiPath = url.searchParams.get('__api_path');
  if (apiPath !== null) {
    url.searchParams.delete('__api_path');
    const qs = url.searchParams.toString();
    req.url = `/api/${apiPath}${qs ? `?${qs}` : ''}`;
  }
  return handleRequest(req, res);
}

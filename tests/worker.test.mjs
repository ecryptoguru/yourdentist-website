// @vitest-environment node
import { it, expect, vi } from 'vitest';
import worker from '../worker.mjs';

const root = 'https://www.yourdentistdentalclinic.com';
it('preserves the entire path and query and serves canonical assets', async () => {
  const path = '/blog/test/?one=2&next=%2F';
  for (const host of ['http://yourdentistdentalclinic.com', 'https://yourdentistdentalclinic.com', 'http://www.yourdentistdentalclinic.com']) {
    const res = await worker.fetch(new Request(host + path), {});
    expect(res.status).toBe(308);
    expect(res.headers.get('location')).toBe(root + path);
  }
  const fetch = vi.fn();
  await worker.fetch(new Request(root + path), { ASSETS: { fetch } });
  expect(fetch).toHaveBeenCalledOnce();
});

it('only forwards allowed events, never raw request headers, queries or unknown text', async () => {
  const fetch = vi.fn(() => new Response(null, { status: 204 }));
  const env = {
    COUNTS: { get: () => ({ fetch }), idFromName: () => 'test' },
    VISIT_LIMIT: { limit: vi.fn(() => ({ success: true })) },
  };
  const url = root + '/visit-events';
  function post(body, origin = root, path = url) {
    return worker.fetch(new Request(path, { method: 'POST', body, headers: {
      Origin: origin, 'Content-Length': String(body.length), 'X-Clinic-Event': '1', Cookie: 'private',
    } }), env);
  }
  expect((await worker.fetch(new Request(url), env)).status).toBe(403);
  expect((await post('name=private')).status).toBe(400);
  expect((await post('call_click', 'https://example.org')).status).toBe(403);
  expect((await post('call_click', root, url + '?name=other')).status).toBe(400);
  expect(fetch).not.toHaveBeenCalled();
  for (const body of ['call_click','whatsapp_click','directions_click','appointment_request']) {
    expect((await post(body)).status).toBe(204);
    expect(fetch).toHaveBeenLastCalledWith('https://internal/', { method: 'POST', body });
  }
  env.VISIT_LIMIT.limit.mockReturnValue({ success: false });
  expect((await post('call_click')).status).toBe(429);
});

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

it('restores archived service links and visit destinations on both hosts', async () => {
  const services = [
    'services/root-canal-treatment', 'services/crown-and-bridge', 'services/dental-restoration',
    'services/aesthetic-dentistry', 'blog/gum-disease-stages-treatment', 'services/teeth-whitening',
    'services/dental-implants', 'services/laser-dentistry', 'services/teeth-extraction',
    'blog/laser-gum-treatment-bhubaneswar', 'services/orthodontic-treatment', 'services/paediatric-dentistry',
  ];
  const redirects = [
    ...services.map((target, i) => [`service-${i + 1}.html`, target + '/']),
    ['achievement_Section.html', 'achievements/'],
    ['certificate-gallery%20(1).html', 'certificates/'],
    ['video-gallery.html', 'videos/'],
    ['bookappointment.html?source=old', '?source=old#appointment'],
    ['maps/dir/?origin=private', 'contact/#entrance'],
  ];
  for (const [from, to] of redirects) {
    for (const host of [root, 'https://yourdentistdentalclinic.com']) {
      const res = await worker.fetch(new Request(host + '/' + from), {});
      expect(res.status).toBe(308);
      expect(res.headers.get('location')).toBe(root + '/' + to);
    }
  }
  const fetch = vi.fn(() => new Response(null, { status: 404 }));
  const res = await worker.fetch(new Request(root + '/service-13.html'), { ASSETS: { fetch } });
  expect(res.status).toBe(404);
});

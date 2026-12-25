const events = ['call_click', 'whatsapp_click', 'appointment_request', 'directions_click'];
const clinicDay = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' });

// The December 2024 site's numbered services used a different order.
const legacyPages = new Map([
  ['/service-1.html', '/services/root-canal-treatment/'],
  ['/service-2.html', '/services/crown-and-bridge/'],
  ['/service-3.html', '/services/dental-restoration/'],
  ['/service-4.html', '/services/aesthetic-dentistry/'],
  ['/service-5.html', '/blog/gum-disease-stages-treatment/'],
  ['/service-6.html', '/services/teeth-whitening/'],
  ['/service-7.html', '/services/dental-implants/'],
  ['/service-8.html', '/services/laser-dentistry/'],
  ['/service-9.html', '/services/teeth-extraction/'],
  ['/service-10.html', '/blog/laser-gum-treatment-bhubaneswar/'],
  ['/service-11.html', '/services/orthodontic-treatment/'],
  ['/service-12.html', '/services/paediatric-dentistry/'],
  ['/achievement_Section.html', '/achievements/'],
  ['/certificate-gallery%20(1).html', '/certificates/'],
  ['/video-gallery.html', '/videos/'],
  ['/bookappointment.html', '/#appointment'],
  ['/maps/dir/', '/contact/#entrance'],
]);

// One SQLite-backed Durable Object per deployment. Only daily counts persist.
export class VisitCounts {
  constructor(state) {
    this.sql = state.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS daily (day TEXT, event TEXT, total INTEGER, PRIMARY KEY(day, event))');
  }

  async fetch(request) {
    if (request.method === 'GET') {
      const rows = this.sql.exec('SELECT day, event, total FROM daily ORDER BY day DESC LIMIT 400').toArray();
      return Response.json(rows, { headers: { 'Cache-Control': 'no-store' } });
    }
    const event = await request.text();
    if (!events.includes(event)) return new Response(null, { status: 400 });
    this.sql.exec('INSERT INTO daily VALUES (?, ?, 1) ON CONFLICT(day, event) DO UPDATE SET total = total + 1',
      clinicDay.format(new Date()), event);
    return new Response(null, { status: 204 });
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === 'GET' || request.method === 'HEAD') {
      const replacement = legacyPages.get(url.pathname);
      if (replacement) {
        const destination = new URL(replacement, 'https://www.yourdentistdentalclinic.com');
        if (url.pathname !== '/maps/dir/') destination.search = url.search;
        return Response.redirect(destination.href, 308);
      }
    }
    if (['yourdentistdentalclinic.com', 'www.yourdentistdentalclinic.com'].includes(url.hostname) &&
        url.origin !== 'https://www.yourdentistdentalclinic.com') {
      url.host = 'www.yourdentistdentalclinic.com';
      url.protocol = 'https:';
      return Response.redirect(url.href, 308);
    }
    if (url.pathname !== '/visit-events') return env.ASSETS.fetch(request);
    const reject = status => new Response(null, { status, headers: { 'Cache-Control': 'no-store' } });
    if (url.search) return reject(400);
    if (request.method === 'GET') {
      if (!env.REPORT_TOKEN || request.headers.get('Authorization') !== 'Bearer ' + env.REPORT_TOKEN) return reject(403);
    } else if (request.method === 'POST') {
      if (request.headers.get('Origin') !== url.origin || request.headers.get('X-Clinic-Event') !== '1') return reject(403);
      if (!/^text\/plain(;|$)/i.test(request.headers.get('Content-Type') || '') ||
          !/^([1-9]|[12][0-9]|3[0-2])$/.test(request.headers.get('Content-Length') || '')) return reject(400);
    } else return reject(405);
    const limit = await env.VISIT_LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') || 'local' });
    if (!limit.success) return reject(429);
    const body = request.method === 'POST' ? await request.text() : undefined;
    if (body !== undefined && !events.includes(body)) return reject(400);
    const counts = env.COUNTS.get(env.COUNTS.idFromName('daily'));
    return counts.fetch('https://internal/', { method: request.method, body });
  },
};

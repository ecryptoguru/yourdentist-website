import { describe, it, expect, vi } from 'vitest';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { clinicDate, dateError } from '../src/lib/appointment';
import { SITE_URL } from '../src/lib/site';
import { clinicInfo } from '../src/lib/data';

describe('Appointment requests', () => {
  it('uses the Indian calendar even when the browser is abroad', () => {
    expect(clinicDate(new Date('2026-12-13T18:30:00Z'))).toBe('2026-12-14');
    expect(dateError('2026-12-14', '2026-12-13')).toContain('Monday');
    expect(dateError('2026-12-13', '2026-12-14')).toBeTruthy();
    expect(dateError('2027-02-30', '2026-12-14')).toBeTruthy();
    expect(dateError('', '2026-12-14')).toBe('');
    expect(dateError('2026-12-20', '2026-12-14')).toBe('');
  });

  it('does not send private parameters or invalid submissions to the counter', async () => {
    const fetch = vi.fn().mockResolvedValue({});
    vi.stubGlobal('fetch', fetch);
    await import('../src/lib/visit-events');
    const a = document.createElement('a');
    a.id = 'appointment-request';
    a.href = clinicInfo.whatsapp + 'private';
    document.body.append(a);
    window.addEventListener('click', e => e.preventDefault(), { once: true });
    a.click();
    expect(fetch).toHaveBeenCalledWith('/visit-events', {
      method: 'POST', body: 'appointment_request', headers: { 'X-Clinic-Event': '1' },
      credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true,
    });
    a.addEventListener('click', e => e.preventDefault());
    a.click();
    expect(fetch).toHaveBeenCalledTimes(1);
    a.remove();
    const maps = document.createElement('a');
    document.body.append(maps);
    maps.href = clinicInfo.mapUrl;
    window.addEventListener('click', e => e.preventDefault(), { once: true });
    maps.click();
    expect(fetch).toHaveBeenCalledTimes(1);
    maps.href = clinicInfo.directionsUrl;
    window.addEventListener('click', e => e.preventDefault(), { once: true });
    maps.click();
    expect(fetch).toHaveBeenLastCalledWith('/visit-events', expect.objectContaining({ body: 'directions_click' }));
    maps.remove();
    vi.unstubAllGlobals();
  });
});

it.skipIf(!existsSync('dist/index.html'))('keeps contact and pricing data consistent in all generated pages', () => {
  for (const file of readdirSync('dist', { recursive: true, encoding: 'utf8' }).filter(f => f.endsWith('.html'))) {
    const html = readFileSync('dist/' + file, 'utf8');
    expect(html, file).not.toMatch(/751019|within 2 hours|₹(?!200\b)|10,000\+|4\.9.star|\/images\/before-after\//i);
    for (const [, prefix, suffix] of html.matchAll(/href="(tel:|https:\/\/wa.me\/|https:\/\/www.google.com\/maps)([^"]+)"/g)) {
      const href = (prefix + suffix).replaceAll('&amp;', '&');
      const url = new URL(href);
      if (url.pathname === '/maps/dir/') url.searchParams.delete('origin');
      expect([clinicInfo.phoneLink, clinicInfo.whatsapp, clinicInfo.mapUrl, clinicInfo.directionsUrl], file).toContain(url.href);
    }
    const data = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(m => JSON.parse(m[1]));
    const clinic = data.find(d => d['@type'] === 'Dentist');
    expect(clinic, file).toMatchObject({
      name: 'Yourdentist Dental Clinic', logo: SITE_URL + clinicInfo.logo,
      sameAs: [clinicInfo.mapUrl, ...Object.values(clinicInfo.socialProfiles)],
      telephone: clinicInfo.phone, address: { postalCode: '751010' },
      makesOffer: { price: 200 }, hasMap: clinicInfo.mapUrl,
    });
  }
});

it.skipIf(!existsSync('dist/index.html'))('publishes unique descriptions for canonical pages', () => {
  const descriptions = new Map<string, string>();
  for (const file of readdirSync('dist', { recursive: true, encoding: 'utf8' }).filter(f => f.endsWith('index.html'))) {
    const html = readFileSync('dist/' + file, 'utf8');
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    expect(description, file).toBeTruthy();
    expect(descriptions.get(description!), `Duplicate description on ${file}`).toBeUndefined();
    descriptions.set(description!, file);
  }
});

it.skipIf(!existsSync('dist/index.html'))('publishes the walk-in policy in visible answers and clinic FAQs', () => {
  expect(existsSync('dist' + clinicInfo.logo)).toBe(true);
  for (const page of ['', 'services/root-canal-treatment/', 'services/orthodontic-treatment/', 'services/dental-implants/']) {
    const html = readFileSync('dist/' + page + 'index.html', 'utf8');
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const faq = [...doc.querySelectorAll('script[type="application/ld+json"]')]
      .map(script => JSON.parse(script.textContent!)).find(schema => schema['@type'] === 'FAQPage');
    expect(doc.querySelector('#faq')?.textContent).toContain(clinicInfo.visitPolicy);
    expect(JSON.stringify(faq.mainEntity)).toContain(clinicInfo.visitPolicy);
    for (const answer of [clinicInfo.access, clinicInfo.payments]) {
      expect(doc.querySelector('#faq')?.textContent).toContain(answer);
      expect(JSON.stringify(faq.mainEntity)).toContain(answer);
    }
  }
});

it.skipIf(!existsSync('dist/index.html'))('shows both entrance views and current visit details', () => {
  const doc = new DOMParser().parseFromString(readFileSync('dist/contact/index.html', 'utf8'), 'text/html');
  const entrance = doc.querySelector('#entrance');
  const images = Array.from(entrance!.querySelectorAll('img'));
  expect(images.map(img => img.getAttribute('src'))).toEqual([
    '/images/gallery/bomikhal-day.webp', '/images/gallery/bomikhal-evening.webp',
  ]);
  for (const img of images) expect(img.alt).toContain('Bomikhal');
  for (const detail of ['8:30 PM', 'no wheelchair-accessible entrance', 'Free on-site parking and free street parking are available', 'We accept cash and UPI.', 'do not offer home visits']) {
    expect(entrance?.textContent).toContain(detail);
  }
});

it.skipIf(!existsSync('dist/index.html'))('puts contact and direct routes before the local guide text', () => {
  for (const slug of ['best-dentist-near-rasulgarh', 'dentist-near-jharpada', 'dental-clinic-near-saheed-nagar', 'dentist-in-bomikhal-bhubaneswar', 'how-to-reach-yourdentist-bomikhal']) {
    const html = readFileSync('dist/blog/' + slug + '/index.html', 'utf8');
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const actions = doc.querySelector('article h1 + section');
    expect(actions?.textContent).toContain(clinicInfo.hours);
    expect(actions?.textContent).toContain(clinicInfo.address);
    expect([...actions!.querySelectorAll('a')].map(a => a.getAttribute('href'))).toEqual([
      clinicInfo.phoneLink, clinicInfo.whatsapp, clinicInfo.directionsUrl, '/contact/#entrance',
    ]);
    expect(doc.querySelector('article img[src="/images/blog/local-guide.svg"]')).toBeNull();
    const storefront = doc.querySelector('article figure img');
    expect(storefront?.getAttribute('alt')).toContain('Bomikhal');
    expect(storefront?.getAttribute('loading')).toBe('lazy');
    expect(existsSync('dist' + storefront?.getAttribute('src'))).toBe(true);
  }
});

it.skipIf(!existsSync('dist/index.html'))('connects Rasulgarh and Jharpada guides to the single clinic and priority services', () => {
  const areas = [
    { slug: 'best-dentist-near-rasulgarh', name: 'Rasulgarh', landmark: 'Nexus Esplanade' },
    { slug: 'dentist-near-jharpada', name: 'Jharpada', landmark: 'Ganesh Mandap Chowk' },
  ];
  const services = ['root-canal-treatment', 'orthodontic-treatment', 'dental-implants'];
  for (const { slug, name, landmark } of areas) {
    const doc = new DOMParser().parseFromString(readFileSync(`dist/blog/${slug}/index.html`, 'utf8'), 'text/html');
    expect(doc.querySelector('h1')?.textContent).toBe(`Dentist near ${name}, Bhubaneswar`);
    expect(doc.querySelector('article')?.textContent).toContain(landmark);
    const routes = [...doc.querySelectorAll<HTMLAnchorElement>('nav[aria-label="Routes to the Bomikhal clinic"] a')];
    expect(routes.map(route => route.textContent?.trim())).toEqual(name === 'Rasulgarh'
      ? ['From Rasulgarh Square', 'From Nexus Esplanade']
      : ['From Ganesh Mandap Chowk, Jharapada']);
    for (const route of routes) {
      const url = new URL(route.href);
      expect(url.searchParams.get('origin')).toContain(route.textContent!.trim().replace(/^From /, ''));
      url.searchParams.delete('origin');
      expect(url.href).toBe(clinicInfo.directionsUrl);
    }
    for (const service of services) {
      expect(doc.querySelector(`article .prose a[href="/services/${service}/"]`)).not.toBeNull();
    }
    const data = [...doc.querySelectorAll('script[type="application/ld+json"]')].map(script => JSON.parse(script.textContent!));
    expect(data.filter(schema => schema['@type'] === 'Dentist')).toHaveLength(1);
    expect(data.find(schema => schema['@type'] === 'BlogPosting').about).toEqual({ '@id': `${SITE_URL}/#organization` });
    expect(data.find(schema => schema['@type'] === 'FAQPage').mainEntity.length).toBeGreaterThanOrEqual(6);
  }
  for (const service of services) {
    const doc = new DOMParser().parseFromString(readFileSync(`dist/services/${service}/index.html`, 'utf8'), 'text/html');
    const links = [...doc.querySelectorAll('nav[aria-label="Directions to the Bomikhal clinic"] a')].map(a => a.getAttribute('href'));
    expect(links).toEqual(areas.map(({ slug }) => `/blog/${slug}/`));
  }
});

it.skipIf(!existsSync('dist/index.html'))('connects each priority service to its estimate guide and separates the check-up fee', () => {
  for (const [service, topic] of [
    ['root-canal-treatment', 'root-canal'],
    ['orthodontic-treatment', 'braces'],
    ['dental-implants', 'dental-implants'],
  ]) {
    const guide = `/blog/${topic}-cost-bhubaneswar/`;
    const serviceHtml = readFileSync(`dist/services/${service}/index.html`, 'utf8');
    expect(serviceHtml).toContain(`href="${guide}"`);
    const doc = new DOMParser().parseFromString(readFileSync(`dist${guide}index.html`, 'utf8'), 'text/html');
    expect(doc.querySelector('.speakable-summary')?.textContent).toContain(`₹${clinicInfo.fee}`);
    expect(doc.querySelector(`article .prose a[href="/services/${service}/"]`)).not.toBeNull();
  }
});

it.skipIf(!existsSync('dist/index.html'))('publishes reciprocal Odia visit information and a verified media profile', () => {
  const en = new DOMParser().parseFromString(readFileSync('dist/contact/index.html', 'utf8'), 'text/html');
  const od = new DOMParser().parseFromString(readFileSync('dist/or/contact/index.html', 'utf8'), 'text/html');
  expect(od.documentElement.lang).toBe('or-IN');
  expect(od.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(SITE_URL + '/or/contact/');
  for (const doc of [en, od]) {
    expect(doc.querySelector('link[hreflang="or-IN"]')?.getAttribute('href')).toBe(SITE_URL + '/or/contact/');
    expect(doc.querySelector('link[hreflang="en-IN"]')?.getAttribute('href')).toBe(SITE_URL + '/contact/');
  }
  const main = od.querySelector('main');
  expect(main?.textContent).toContain(clinicInfo.address);
  expect(main?.textContent).toContain(clinicInfo.hours);
  expect(main?.textContent).toContain('₹' + clinicInfo.fee);
  for (const href of [clinicInfo.phoneLink, clinicInfo.whatsapp, clinicInfo.directionsUrl]) {
    expect([...main!.querySelectorAll('a')].map(a => a.getAttribute('href'))).toContain(href);
  }
  const about = new DOMParser().parseFromString(readFileSync('dist/about/index.html', 'utf8'), 'text/html');
  const expert = 'https://www.swasthya.plus/experts/dr-arpita-dash';
  const person = [...about.querySelectorAll('script[type="application/ld+json"]')]
    .map(script => JSON.parse(script.textContent!)).find(schema => schema['@type'] === 'Person');
  expect(person.sameAs).toContain(expert);
  expect(about.querySelector('a[href="' + expert + '"]')).not.toBeNull();
});

it.skipIf(!existsSync('dist/index.html'))('describes the visible clinic photos and links to entrance details', () => {
  const doc = new DOMParser().parseFromString(readFileSync('dist/gallery/index.html', 'utf8'), 'text/html');
  const gallery = Array.from(doc.querySelectorAll('script[type="application/ld+json"]'))
    .map(script => JSON.parse(script.textContent!))
    .find(schema => schema['@type'] === 'ImageGallery');
  const photos = Array.from(doc.querySelectorAll<HTMLImageElement>('#gallery-grid-full img'));
  expect(photos.length).toBeGreaterThanOrEqual(4);
  expect(gallery.image).toEqual(photos.map(img => ({
    '@type': 'ImageObject',
    contentUrl: SITE_URL + img.getAttribute('src'),
    caption: img.alt,
  })));
  expect(doc.querySelector('main a[href="/contact/#entrance"]')).toBeTruthy();
});

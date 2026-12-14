document.addEventListener('click', (event) => {
  if (event.defaultPrevented || !(event.target instanceof Element)) return;
  const link = event.target.closest('a');
  if (!link) return;
  let action;
  if (link.id === 'appointment-request') action = 'appointment_request';
  else if (link.protocol === 'tel:') action = 'call_click';
  else if (link.hostname === 'wa.me') action = 'whatsapp_click';
  else if (link.hostname === 'www.google.com' && link.pathname.startsWith('/maps/dir/')) action = 'directions_click';
  else return;
  void fetch('/visit-events', {
    method: 'POST', body: action, headers: { 'X-Clinic-Event': '1' },
    credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true,
  }).catch(() => { /* Contact links work even if counting fails. */ });
});

export {};

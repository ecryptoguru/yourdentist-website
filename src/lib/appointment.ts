export function clinicDate(now = new Date()) {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' }).format(now);
}

export function dateError(value: string, today = clinicDate()) {
  if (!value) return '';
  const date = new Date(value + 'T00:00:00Z');
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value || value < today)
    return 'Choose today or a later date.';
  return date.getUTCDay() === 1 ? 'The clinic is closed on Mondays. Choose Tuesday to Sunday.' : '';
}

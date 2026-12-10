function today() {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: process.env.APP_TIME_ZONE || 'Asia/Kolkata', year:'numeric', month:'2-digit', day:'2-digit' }).formatToParts(new Date());
  const p = Object.fromEntries(parts.map(({type,value}) => [type,value]));
  return `${p.year}-${p.month}-${p.day}`;
}
function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000')) return false;
  const d = new Date(value + 'T00:00:00Z');
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0,10) === value;
}
function ranges(date) {
  const first = date.slice(0,7) + '-01';
  const last = new Date(first + 'T00:00:00Z');
  last.setUTCDate(0);
  const end = last.toISOString().slice(0,10);
  return { daily: [date,date], monthToDate: [first,date], monthly: [end.slice(0,7)+'-01',end] };
}
module.exports = { today, validDate, ranges };


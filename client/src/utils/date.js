export function today(){const parts=new Intl.DateTimeFormat('en-CA',{timeZone:import.meta.env.VITE_APP_TIME_ZONE || 'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const p=Object.fromEntries(parts.map(({type,value})=>[type,value]));return `${p.year}-${p.month}-${p.day}`;}
export const formatDate=date=>new Intl.DateTimeFormat('en-GB',{dateStyle:'medium',timeZone:'UTC'}).format(new Date(date+'T00:00:00Z'));
export const SLOTS=['Morning (fasting)','After breakfast','After lunch','After dinner'];


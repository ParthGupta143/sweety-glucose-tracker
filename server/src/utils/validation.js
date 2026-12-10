const { today, validDate } = require('./dateUtils');
const SLOTS = ['Morning (fasting)', 'After breakfast', 'After lunch', 'After dinner'];
function validateReading(body = {}, currentDate = today()) {
  const { date, slot, value } = body;
  if (value === undefined || value === null || (typeof value === 'string' && !value.trim())) return 'Please enter a glucose value.';
  if (!(typeof value === 'number' || (typeof value === 'string' && /^\d+$/.test(value))) || !Number.isInteger(Number(value)) || Number(value) < 40 || Number(value) > 600) return 'Value must be between 40 and 600 mg/dl and be a whole number.';
  if (!validDate(date)) return 'Please enter a valid date.';
  if (date > currentDate) return 'Date cannot be in the future.';
  if (!SLOTS.includes(slot)) return 'Please select a valid time slot.';
  return null;
}
module.exports = { SLOTS, validateReading };


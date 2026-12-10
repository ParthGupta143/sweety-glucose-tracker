const pool = require('../src/config/db');
const fs = require('node:fs');
const path = require('node:path');
(async () => {
  try { await pool.query(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8')); console.log('Schema ready'); }
  catch (err) { console.error(err.message); process.exitCode = 1; }
  finally { await pool.end(); }
})();


const pool = require('../config/db');
const {validateReading} = require('../utils/validation');
const fields = 'id, reading_date::text AS date, slot, value';
const slotOrder = "CASE slot WHEN 'Morning (fasting)' THEN 1 WHEN 'After breakfast' THEN 2 WHEN 'After lunch' THEN 3 ELSE 4 END";
const validId = id => /^\d+$/.test(id) && Number(id)>0 && Number(id)<=2147483647;
async function list(req,res) {
  const {rows} = await pool.query(`SELECT ${fields} FROM readings WHERE user_id=$1 ORDER BY reading_date DESC, ${slotOrder}`,[req.userId]);
  res.json(rows);
}
async function save(req,res) {
  const id = req.params.id; const body = req.body || {};
  if (id && !validId(id)) return res.status(400).json({message:'Invalid reading ID.'});
  const error = validateReading(body); if(error) return res.status(400).json({message:error});
  const {date,slot,value} = body;
  try {
    const {rows:existing} = await pool.query('SELECT slot FROM readings WHERE user_id=$1 AND reading_date=$2 AND ($3::int IS NULL OR id<>$3)',[req.userId,date,id || null]);
    if(existing.length>=4) return res.status(409).json({message:`You can add only 4 readings per day. You already have a ${slot} reading for this date.`});
    if(existing.some(r=>r.slot===slot)) return res.status(409).json({message:`You already have a ${slot} reading for this date.`});
    const result = id ? await pool.query(`UPDATE readings SET reading_date=$1,slot=$2,value=$3,updated_at=NOW() WHERE id=$4 AND user_id=$5 RETURNING ${fields}`,[date,slot,Number(value),id,req.userId]) : await pool.query(`INSERT INTO readings(user_id,reading_date,slot,value) VALUES($1,$2,$3,$4) RETURNING ${fields}`,[req.userId,date,slot,Number(value)]);
    if(!result.rows[0]) return res.status(404).json({message:'Reading not found.'});
    res.status(id?200:201).json(result.rows[0]);
  } catch(e) { if(e.code==='23505') return res.status(409).json({message:`You already have a ${slot} reading for this date.`}); throw e; }
}
async function remove(req,res) {
  if(!validId(req.params.id)) return res.status(400).json({message:'Invalid reading ID.'});
  const result=await pool.query('DELETE FROM readings WHERE id=$1 AND user_id=$2',[req.params.id,req.userId]);
  if(!result.rowCount) return res.status(404).json({message:'Reading not found.'});
  res.status(204).end();
}
module.exports={list,save,remove,slotOrder};


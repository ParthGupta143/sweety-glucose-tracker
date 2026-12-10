const pool = require('../config/db');
const {today,validDate,ranges} = require('../utils/dateUtils');
const {slotOrder} = require('./readingController');
async function report(req,res) {
  const date=req.query.date || today();
  if(!validDate(date) || date>today()) return res.status(400).json({message:'Select a valid date that is not in the future.'});
  const periods=ranges(date); const result={};
  const {rows}=await pool.query(`SELECT reading_date::text AS date,slot,value FROM readings WHERE user_id=$1 AND reading_date BETWEEN $2 AND $3 ORDER BY reading_date, ${slotOrder}`,[req.userId,periods.monthly[0],date]);
  for(const [key,[start,end]] of Object.entries(periods)) {
    const readings=rows.filter(r=>r.date>=start && r.date<=end); const values=readings.map(r=>r.value); const count=values.length;
    result[key]={start,end,count,highest:count?Math.max(...values):null,lowest:count?Math.min(...values):null,average:count?Number((values.reduce((a,b)=>a+b,0)/count).toFixed(1)):null};
    if(key!=='monthly') result[key].readings=readings;
  }
  res.json(result);
}
module.exports={report};


const pool=require('../src/config/db'); const bcrypt=require('bcrypt');
const {today}=require('../src/utils/dateUtils');
const {SLOTS}=require('../src/utils/validation');
(async()=>{const client=await pool.connect();try{
 await client.query('BEGIN');
 const hash=await bcrypt.hash('DemoOnly123!',12);
 const {rows}=await client.query(`INSERT INTO users(name,email,password_hash) VALUES('Demo Patient','demo@example.com',$1) ON CONFLICT(email) DO UPDATE SET email=EXCLUDED.email RETURNING id`,[hash]);
 for(let day=0;day<35;day++) {const date=new Date(today()+'T00:00:00Z');date.setUTCDate(date.getUTCDate()-day);for(let i=0;i<4;i++) await client.query('INSERT INTO readings(user_id,reading_date,slot,value) VALUES($1,$2,$3,$4) ON CONFLICT DO NOTHING',[rows[0].id,date.toISOString().slice(0,10),SLOTS[i],95+((day*13+i*29)%85)]);}
 await client.query('COMMIT');console.log('Demo: demo@example.com / DemoOnly123!');
}catch(e){await client.query('ROLLBACK');console.error(e.message);process.exitCode=1;}finally{client.release();await pool.end();}})().catch(e=>{console.error(e.message);process.exitCode=1;});


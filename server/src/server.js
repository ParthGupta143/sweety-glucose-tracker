const app=require('./app'); const pool=require('./config/db');
(async()=>{
  if(!process.env.DATABASE_URL || !process.env.JWT_SECRET || process.env.JWT_SECRET.length<32) throw new Error('Configure DATABASE_URL and a JWT_SECRET of at least 32 characters.');
  await pool.query('SELECT 1');
  app.listen(process.env.PORT || 5000,()=>console.log('Sweety API ready'));
})().catch(e=>{console.error(e.message);process.exit(1);});


const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const normalize = email => typeof email === 'string' ? email.trim().toLowerCase() : '';
async function register(req,res) {
  const {name,password} = req.body || {}; const email = normalize(req.body?.email);
  if (typeof name !== 'string' || !name.trim() || name.trim().length > 100 || !emailPattern.test(email) || email.length > 254 || typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password) > 72) return res.status(400).json({message:'Enter a valid name, email and password (at least 8 characters, at most 72 bytes).'});
  const hash = await bcrypt.hash(password,12);
  try {
    const {rows} = await pool.query('INSERT INTO users(name,email,password_hash) VALUES($1,$2,$3) RETURNING id,name,email',[name.trim(),email,hash]);
    res.status(201).json({user:rows[0]});
  } catch(e) { if(e.code === '23505') return res.status(409).json({message:'Email already registered.'}); throw e; }
}
async function login(req,res) {
  const email = normalize(req.body?.email); const password = req.body?.password;
  if (typeof password !== 'string' || Buffer.byteLength(password)>72) return res.status(400).json({message:'Invalid credentials.'});
  const {rows} = await pool.query('SELECT * FROM users WHERE email=$1',[email]);
  const user = rows[0];
  if (!user || !(await bcrypt.compare(password,user.password_hash))) return res.status(401).json({message:'Invalid email or password.'});
  const token = jwt.sign({},process.env.JWT_SECRET,{subject:String(user.id),expiresIn:'1d',algorithm:'HS256'});
  res.json({token,user:{id:user.id,name:user.name,email:user.email}});
}
async function me(req,res) {
  const {rows} = await pool.query('SELECT id,name,email FROM users WHERE id=$1',[req.userId]);
  if(!rows[0]) return res.status(401).json({message:'Account not found.'});
  res.json({user:rows[0]});
}
module.exports = {register,login,me};


const jwt = require('jsonwebtoken');
module.exports = (req,res,next) => {
  const match = /^Bearer (\S+)$/.exec(req.headers.authorization || '');
  if (!match) return res.status(401).json({message:'Please log in.'});
  try { const payload = jwt.verify(match[1], process.env.JWT_SECRET, {algorithms:['HS256']}); req.userId = payload.sub; next(); }
  catch { res.status(401).json({message:'Session expired or invalid. Please log in.'}); }
};


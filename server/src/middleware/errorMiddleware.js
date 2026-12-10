const wrap = fn => (req,res,next) => Promise.resolve(fn(req,res,next)).catch(next);
function errorMiddleware(err, req, res, next) {
  if (err.type === 'entity.parse.failed') return res.status(400).json({message:'Invalid JSON.'});
  console.error(err.message);
  res.status(500).json({message:'Something went wrong. Please try again.'});
}
module.exports = { wrap, errorMiddleware };


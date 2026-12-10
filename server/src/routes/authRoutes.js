const router=require('express').Router();
const {register,login,me}=require('../controllers/authController');
const auth=require('../middleware/authMiddleware');
const {wrap}=require('../middleware/errorMiddleware');
router.post('/register',wrap(register)); router.post('/login',wrap(login)); router.get('/me',auth,wrap(me));
module.exports=router;


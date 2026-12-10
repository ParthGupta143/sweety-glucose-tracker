const router=require('express').Router();
const {report}=require('../controllers/reportController');
const {wrap}=require('../middleware/errorMiddleware');
router.get('/',wrap(report)); module.exports=router;


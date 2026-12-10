const router=require('express').Router();
const {list,save,remove}=require('../controllers/readingController');
const {wrap}=require('../middleware/errorMiddleware');
router.get('/',wrap(list)); router.post('/',wrap(save)); router.put('/:id',wrap(save)); router.delete('/:id',wrap(remove));
module.exports=router;


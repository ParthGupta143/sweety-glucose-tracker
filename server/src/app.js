require('dotenv').config();
const express=require('express'); const cors=require('cors');
const auth=require('./middleware/authMiddleware');
const {errorMiddleware}=require('./middleware/errorMiddleware');
const app=express();
app.use(cors({origin:process.env.CLIENT_ORIGIN || 'http://localhost:5173'}));
app.use(express.json({limit:'16kb'}));
app.get('/api/health',(req,res)=>res.json({status:'ok'}));
app.use('/api/auth',require('./routes/authRoutes'));
app.use('/api/readings',auth,require('./routes/readingRoutes'));
app.use('/api/reports',auth,require('./routes/reportRoutes'));
app.use((req,res)=>res.status(404).json({message:'Route not found.'}));
app.use(errorMiddleware); module.exports=app;


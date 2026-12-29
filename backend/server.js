import express from 'express'; import cors from 'cors'; import dotenv from 'dotenv'; import mongoose from 'mongoose';
import auth from './routes/auth.js'; import admin from './routes/admin.js'; import shop from './routes/shop.js';
dotenv.config(); const app=express();
app.use(cors()); app.use(express.json());
app.use('/api/auth',auth); app.use('/api/admin',admin); app.use('/api/shop',shop);
app.get('/',(req,res)=>res.json({ok:true,msg:'Billing API is running'}));
mongoose.connect(process.env.MONGO_URI).then(()=>{console.log('MongoDB connected');app.listen(process.env.PORT||5000,()=>console.log('Server running on port 5000'))}).catch(e=>console.error(e));

import dotenv from 'dotenv'; import mongoose from 'mongoose'; import User from './models/User.js'; dotenv.config();
await mongoose.connect(process.env.MONGO_URI);
if(!await User.findOne({email:process.env.ADMIN_EMAIL})){await User.create({role:'master_admin',shopName:'Master Admin',ownerName:'Admin',email:process.env.ADMIN_EMAIL,password:process.env.ADMIN_PASSWORD});console.log('Master Admin created:',process.env.ADMIN_EMAIL)}else console.log('Admin already exists');
process.exit();

import mongoose from 'mongoose';
const ref={type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true};
export const Product=mongoose.model('Product',new mongoose.Schema({retailerId:ref,name:String,price:Number,stock:{type:Number,default:0},unit:{type:String,default:'pcs'}},{timestamps:true}));
export const Customer=mongoose.model('Customer',new mongoose.Schema({retailerId:ref,name:String,phone:String,address:String},{timestamps:true}));
export const Bill=mongoose.model('Bill',new mongoose.Schema({retailerId:ref,customerName:String,items:[{name:String,price:Number,qty:Number,total:Number}],subtotal:Number,discount:{type:Number,default:0},gst:Number,grandTotal:Number,paymentMode:{type:String,default:'cash'}},{timestamps:true}));

import mongoose from 'mongoose'; import bcrypt from 'bcryptjs';
const s=new mongoose.Schema({role:{type:String,enum:['master_admin','retailer'],required:true},shopName:String,ownerName:String,phone:String,email:{type:String,unique:true,required:true,lowercase:true},password:{type:String,required:true},isActive:{type:Boolean,default:true},planExpiry:Date,lastLogin:Date,createdBy:{type:mongoose.Schema.Types.ObjectId,ref:'User'}},{timestamps:true});
s.pre('save',async function(){if(this.isModified('password'))this.password=await bcrypt.hash(this.password,10)});
s.methods.match=async function(p){return bcrypt.compare(p,this.password)};
export default mongoose.model('User',s);

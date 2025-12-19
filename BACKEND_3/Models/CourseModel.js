const mongoose=require('mongoose');
const CourseSchema=new mongoose.Schema({
    name:{type:String,required:true},
    coursecode:{type:String,required:true,unique:true},
    price:{type:Number}})
const courseModel=mongoose.model("course",CourseSchema);
module.exports=courseModel;
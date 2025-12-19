const mongoose=require('mongoose');
const StudentSchema=new mongoose.Schema({
    name:{type:String,required:true},
    age:{type:Number},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true},
    dept:{type:String},
    role:{type:String,enum:['student','admin'],default:'student'},
    AssignedCourses:[{type:mongoose.Schema.Types.ObjectId,ref:'course'}]
},{timestamps:true});
const studentModel=mongoose.model("student",StudentSchema);
module.exports=studentModel;
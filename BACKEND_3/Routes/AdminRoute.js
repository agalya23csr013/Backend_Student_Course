const express=require('express');
const router=express.Router();
const bcrypt=require('bcrypt');
const studentModel=require('../Models/StudentModel');
const jwt=require('jsonwebtoken');
router.post('/adminlogin', async (req, res) => {
    try {
        const {email,password}=req.body;
        const user =await studentModel.findOne({email:email});
        if(user.role!='admin'){
            return res.json({message:"not authorized"});
        };
        const verifypassword=await bcrypt.compare(password,user.password);
        console.log(verifypassword);
        const ispasswordcorrect=user.password===password;
        console.log(ispasswordcorrect);
        if(verifypassword===false){
            return res.json({message:"incorrect password"});
        }
        const token=await jwt.sign({userId:user._id},"Backend123")
        res.cookie("token",token)
        res.json({message:"admin logged in successfully", data:user});
    }catch (error) {
        res.send({message:error.message});
    }
});
router.patch('/assigncourse/:studentId', async (req, res) => {
    try {
        const {studentId}=req.params;
        console.log(studentId);
        const {courseId}=req.body;
        const student=await studentModel.findById(studentId);
        if(!student){
            return res.json({message:"student not found"});
        }
        const assign=await studentModel.findByIdAndUpdate(studentId,{AssignedCourses:courseId});
        res.json({message:"course assigned successfully", data:student});
    }catch (error) {
        res.send({message:error.message});
    }
});
module.exports=router;
const express=require('express');
const router=express.Router();
const bcrypt=require('bcrypt');
const mongoose=require('mongoose');
const validator=require('validator');
const studentModel=require('../Models/StudentModel');
const jwt=require('jsonwebtoken');
const auth=require('../Middleware/Auth');
//signup route
router.post('/signup', async (req, res) => {
    try {
        const {name,email,password,dept,age,role}=req.body;
        if(!validator.isEmail(email)){
            return res.json({message:"invalid email"});
        }
        if(!validator.isStrongPassword(password)){
            return res.json({message:"password is not strong enough"});
        }
        const hashedpassword=await bcrypt.hash(password,10);
        const signupstudent=new studentModel({
            name:name,
            email:email,
            password:hashedpassword,
            dept:dept,
            age:age,
            role:role
        });
        await signupstudent.save();
        res.json({message:"student signed up successfully", data:signupstudent});
    } catch (error) {
        res.send({message:error.message});
    }
});
//login route
router.post('/login', async (req, res) => {
    try {
        const {email,password}=req.body;
        const user =await studentModel.findOne({email:email});
        if(user.role!='student'){
            return res.json({message:"not authorized"});
        };
        const verifypassword=await bcrypt.compare(password,user.password);
        console.log(verifypassword);
        const ispasswordcorrect=user.password===password;
        console.log(ispasswordcorrect);
        if(verifypassword===false){
            return res.json({message:"incorrect password"});
        }
        const token=await jwt.sign({userId:user._id,role:user.role},"Backend123")
        console.log(token);
        res.cookie("token",token)
        res.json({message:"student logged in successfully", data:user});
    }catch (error) {
        res.send({message:error.message});
    }
});


router.get('/student', auth, async (req, res) => {
    try {
        const student=await studentModel.find();
        if(!student){
            return res.json({message:"no student found"});
        }
        res.json({message:"all students",data:student});
    } catch (error) {
        res.send(error.message);
    }
})
//get student by id
router.get('/student/:id', async (req, res) => {
    try {
        const loggeduser=req.user;
        console.log(loggeduser);
        const {id}=req.params;
        const student=await studentModel.findById(id);
        if(!student){
            return res.json({message:"student not found"});
        }
        res.json({message:"student found",data:student});
    } catch (error) {
        res.send(error.message);
    }
})


router.post('/addstudent', async (req, res) => {
    try{
        const {name,email,age,dept}=req.body;
    const newStudent = new studentModel({
    name:name,
    email:email,
    age:age,
    dept:dept
    });
    if(!newStudent){
        return res.json({message:"student not created"});
    }
    await newStudent.save();
    res.send(newStudent);
    }catch(err){
        res.send(err.message);
    }
})
router.delete('/deletestudent/:id', auth, async(req, res) => {
    try {
        const loggeduser=req.user;
        console.log(loggeduser);
        const {id}=req.params;
        const deleted = await studentModel.findByIdAndDelete(id);
        if(!deleted){
            return  res.json({message:"student not found"});
        }
        res.json({message:"student deleted successfully",data:deleted.name});
    } catch (error) {
        res.send(error.message);
    }
});
router.get('/studentcourse/:studentId',async(req,res)=>{
    try {
        const {studentId}=req.params;
        const data=await studentModel.findById(studentId).populate('AssignedCourses');
        res.json({message:"student courses",data:data});
    } catch (error) {
        res.json({message:error.message});
    }
})
router.put('/updatestudent/:id', auth, async(req, res) => {
    try {
        const loggeduser=req.user;
        console.log(loggeduser);
        const{id}=req.params;
        const {name,email,age,dept}=req.body;
        const updatedStudent=await studentModel.findByIdAndUpdate(id,{name,email,age,dept})
        if(!updatedStudent){
            return res.json({message:"student not found"});
        }
        res.json({message:"student updated successfully",data:updatedStudent});
    } catch (error) {
        res.send(error.message);
    }
});
module.exports=router;
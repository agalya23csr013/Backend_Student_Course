const express=require('express');
const router=express.Router();
const mongoose=require('mongoose');
const courseModel=require('../Models/CourseModel');
const auth=require('../Middleware/Auth');
router.get('/course', auth, async (req, res) => {
    try {
        const loggeduser=req.user;
        console.log(loggeduser);
        const course=await courseModel.find();
        res.json(course);
        if(!course){
            return res.json({message:"no course found"});
        }
    } catch (error) {
        res.send(error.message);
    }
})
//get course by id
router.get('/course/:id', auth, async (req, res) => {
    try {
        const loggeduser=req.user;
        console.log(loggeduser);
        const {id}=req.params;
        const course=await courseModel.findById(id);
        if(!course){
            return res.json({message:"course not found"});
        }
        res.json({message:"course found",data:course});
    } catch (error) {
        res.send(error.message);
    }
});

router.post('/addcourse', async (req, res) => {
    try{
        const {name,coursecode,price}=req.body;
    const newCourse = new courseModel({
    name:name,
    coursecode:coursecode,
    price:price,
    });
    if(!newCourse){
        return res.json({message:"course not created"});
    }
    await newCourse.save();
    res.send(newCourse);
    }catch(err){
        res.send(err.message);
    }
})
router.delete('/deletecourse/:id', auth, async (req, res) => {
    try {
        const loggeduser=req.user;
        console.log(loggeduser);
        const {id}=req.params;
        const deleted=await courseModel.findByIdAndDelete(id);
        if(!deleted){
            return res.json({message:"course not found"});
        }
    res.json({message:"course deleted successfully",data:deleted.name});
    } catch (error) {
        res.send(error.message);
    }
});
router.put('/updatecourse/:id',auth, async (req, res) => {
    try {
        const loggeduser=req.user;
        console.log(loggeduser);
        const{id}=req.params;
        const {name,coursecode,price}=req.body;
        const updatedCourse=await courseModel.findByIdAndUpdate(id,{name,coursecode,price})
        if(!updatedCourse){
            return res.json({message:"course not found"});
        }
        res.json({message:"course updated successfully",data:updatedCourse});
    } catch (error) {
        res.send(error.message);
    }
});
module.exports=router;
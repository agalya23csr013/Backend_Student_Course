const mongoose=require('mongoose');
const express=require('express');
const app=express();
async function connectDB(){
mongoose.connect('mongodb+srv://backend:backend123@backend.gfxkfcd.mongodb.net/backend_3').then(()=>{
    console.log("Connected to MongoDB");
    app.listen(3000,()=>{
    console.log("Server is running on port http://localhost:3000");
})
}).catch((err)=>{
    console.log(err);
})
}
module.exports=connectDB;
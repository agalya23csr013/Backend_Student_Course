const express = require('express');
const mongoose=require('mongoose');
const cookieParser = require('cookie-parser');
const connectDB=require('./Connection/connect');
const app = express();
app.use(cookieParser());
app.use(express.json());
const adminRoute=require('./Routes/AdminRoute');
const studentRoute = require('./Routes/StudentRoute');
const courseRoute = require('./Routes/CourseRoute');
app.use('/', courseRoute);
app.use('/', studentRoute);
app.use('/', adminRoute);
connectDB().then(()=>{
    app.listen(3000,()=>{
    console.log("server is running on port http://localhost:3000");
})
})
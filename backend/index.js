const express= require("express");
const dotenv=require("dotenv").config();
const dbConnect= require("./dbconfig");
const app=express();
const authroutes=require("./routes/authrouts")
const userroutes=require("./routes/userroutes")
const cors=require("cors");
dbConnect();
//Middleware
app.use(express.json());
app.use(cors({
    origin: '*'
}));
//Api routs

app.use('/auth',authroutes);
app.use('/',userroutes);

//server

const PORT= process.env.APP_PORT || 8002;

app.listen(PORT,()=>{
    console.log("Server running on the "+PORT);
})
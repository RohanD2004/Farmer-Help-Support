const router = require("express").Router();
const verifyToken= require("../middlewares/authmiddleware")
const usermiddleware= require("../middlewares/usermiddleware")
const {savechat,fertilizerPrediction,croprecommed,yeildprediction}= require("../controllers/usercontroller");

//farmer help chatbot routes 
router.get('/admin',verifyToken, usermiddleware("Admin"),(req,res)=>{
    res.status(200).json({message:"Welcome Admin"});
})

//chat model routes
router.post("/storemsg",verifyToken,savechat);

//route for fertilizer predicition
router.post("/fertilizerprediction",verifyToken,fertilizerPrediction);

//route for croprecommendation
router.post("/croprecommend",verifyToken,croprecommed);

//route for yeild prediction
router.post("/yeildprediction",verifyToken,yeildprediction);

module.exports=router;
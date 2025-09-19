const router= require("express").Router();
const {register,login}=require("../controllers/authcontroller")


router.get('/login',login);
router.post('/register',register);

module.exports=router;
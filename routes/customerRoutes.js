let express=require("express")
import CustomerModel from "../models/CustomerModel";

let router=express.Router();

router.get("/",(req,res)=>{
    res.send("customer route!!")
})

router.post("/register",(req,res)=>{
    let data=req.body;
})

module.exports=router;
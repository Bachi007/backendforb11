var express = require('express');
var router = express.Router();
var User=require('../models/user');
var bcrypt=require('bcryptjs');
var jwt=require('jsonwebtoken');
var nodemailer=require('nodemailer');

router.post("/registration",(req,res)=>{

    User.findOne({userName:req.body.userName})
    .then(async (data)=>{
      if(data){
        res.send({"status":"username already exist"})
      }
      else{
        var userdata=new User({
          userName:req.body.userName,
          password:await bcrypt.hash(req.body.password,10),
          email:req.body.email,
          phone:req.body.phone
        })
        userdata.save()
        .then(()=>res.send({"status":"user registered!..."}))
        .catch(()=>res.send({"status":"something went wrong"}))
        var transporter=nodemailer.createTransport({
          service:'gmail',
          auth:{
            user:"chitturi.bhaskarasai@gmail.com",
            pass:"fsoh lrei dybt rluw"
          }
        })
        var mailOptions={
          from:"chitturi.bhaskarasai@gmail.com",
          to:req.body.email,
          subject:"Registration with DRF",
          text:`Hey ${req.body.userName} welcome to DRF!...`
        }
        transporter.sendMail(mailOptions,(err)=>{
          if(err){
            console.log("something went wrong")
          }
          else{
            console.log("mail sent")
          }
        })






      }
    })
    .catch(()=>res.send({"status":"something went wrong"}))
     
})

router.post("/login",(req,res)=>{
  User.findOne({userName:req.body.userName})
  .then(async (data)=>{
    if(data){
      if(await bcrypt.compare(req.body.password,data.password)){
        const token=await jwt.sign({userId:data._id},process.env.SECRET, {expiresIn:'1h'})
        res.send({"status":"Login Sucess","token":token,"userId":data._id})
      }
      else{
        res.send({"status":"username or password incorrect"})
      }
    }
    else{
      res.send({"status":"user not found"})
    }
  })
})


module.exports = router;

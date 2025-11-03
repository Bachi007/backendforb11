var express = require('express');
var product=require('../models/product');

var router = express.Router();

router.get("/hello",(req,res)=>{
  res.send("Hello world");
})

router.get("/products",(req,res)=>{
 // console.log(product)
    product.find()
    .then((data)=>res.send(data))
    .catch((e)=>console.log(e))
})

router.post("/addproduct",(req,res)=>{
  var newproduct=new product(req.body);
  newproduct.save()
  .then(()=>res.send("product added!..."))
  .catch((e)=>console.log(e))
})

router.post("/addMany",(req,res)=>{
  product.insertMany(req.body)
   .then(()=>res.send("products added!..."))
  .catch((e)=>console.log(e))
})


router.delete("/delete/:pid",(req,res)=>{
    var pid=req.params.pid;
    product.deleteOne({_id:pid})
    .then(()=>res.send({"status":"product deleted"}))
    .catch(()=>res.send({"status":"something went wrong"}))
})

router.patch("/updatenow/:pid",(req,res)=>{
  var pid=req.params.pid;
    product.findOneAndUpdate({_id:pid},{...req.body})
    .then(()=>res.send({"status":"product updated"}))
    .catch(()=>res.send({"status":"something went wrong"}))
})

router.put("/updateall/:pid",(req,res)=>{
    var pid=req.params.pid;
    product.findOneAndReplace({_id:pid},req.body)
     .then(()=>res.send({"status":"product updated"}))
    .catch(()=>res.send({"status":"something went wrong"}))
})

router.get("/lessthan",(req,res)=>{
    var price=req.query.price;//localhost:4300/lessthan?price=45000
    product.find({productPrice:{$lt:price}})
    .then((data)=>res.send(data))
    .catch(()=>res.send("no data"));
})

router.get("/sortproducts",(req,res)=>{
      var {orderby,order}=req.query;
      
      var sortObj={[orderby]:order=='asc' ? 1:-1}

      product.find().sort(sortObj)
      .then((data)=>res.send(data))
    .catch(()=>res.send("no data"));

    })

    router.get("/paging",(req,res)=>{
      var {page,limit}=req.query;
      var skipnum=(page-1)*limit;

      product.find().skip(skipnum).limit(limit)
      .then((data)=>res.send(data))
    .catch(()=>res.send("no data"));

    })



module.exports = router;

var mongoose=require('mongoose');

var productSchema=new mongoose.Schema({
  productName:String,
  productDescription:String,
  productPrice:Number,
  productImage:String,
  productCategory:String  
})

module.exports=mongoose.model("products",productSchema);;


const mongoose=require("mongoose")

const BidSchema=new mongoose.Schema({

projectId:String,
freelancerEmail:String,
bidAmount:Number,
message:String,
status:{type:String,default:"pending"}

})

module.exports=mongoose.model("Bid",BidSchema)
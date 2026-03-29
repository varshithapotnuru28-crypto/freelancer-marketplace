const mongoose=require("mongoose")

const ApplicationSchema=new mongoose.Schema({

projectId:String,
freelancerEmail:String,
message:String,
status:{type:String,default:"pending"}

})

module.exports=mongoose.model("Application",ApplicationSchema)
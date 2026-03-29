const mongoose=require("mongoose")

const ProjectSchema=new mongoose.Schema({

title:String,
description:String,
budget:Number,
category:String,
clientEmail:String,
datePosted:{
type:Date,
default:Date.now
}

})

module.exports=mongoose.model("Project",ProjectSchema)
const express = require("express")
const Message = require("../models/Message")

const router = express.Router()

router.post("/",async(req,res)=>{

const msg = new Message(req.body)

await msg.save()

res.json({message:"Message sent"})

})

router.get("/:user1/:user2",async(req,res)=>{

const messages = await Message.find({

$or:[
{sender:req.params.user1,receiver:req.params.user2},
{sender:req.params.user2,receiver:req.params.user1}
]

})

res.json(messages)

})

module.exports = router
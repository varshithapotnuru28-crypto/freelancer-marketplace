const express = require("express")
const Bid = require("../models/Bid")
const auth = require("../middleware/auth")

const router = express.Router()

router.post("/",auth,async(req,res)=>{

const bid = new Bid({

projectId:req.body.projectId,
freelancerEmail:req.user.email,
bidAmount:req.body.bidAmount,
message:req.body.message

})

await bid.save()

res.json({message:"Bid placed"})

})

router.get("/:projectId",async(req,res)=>{

const bids = await Bid.find({projectId:req.params.projectId})

res.json(bids)

})

module.exports = router
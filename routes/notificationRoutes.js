const express = require("express")
const Notification = require("../models/Notification")

const router = express.Router()

router.get("/:email",async(req,res)=>{

const notes = await Notification.find({userEmail:req.params.email})

res.json(notes)

})

module.exports = router
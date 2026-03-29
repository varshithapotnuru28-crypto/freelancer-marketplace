const express = require("express")
const User = require("../models/User")
const auth = require("../middleware/auth")

const router = express.Router()

router.get("/profile",auth,async(req,res)=>{

const user = await User.findOne({email:req.user.email})

res.json(user)

})

router.put("/profile",auth,async(req,res)=>{

await User.updateOne(
{email:req.user.email},
req.body
)

res.json({message:"Profile updated"})

})

module.exports = router
const express = require("express")
const Application = require("../models/Application")
const auth = require("../middleware/auth")

const router = express.Router()

router.post("/",auth,async(req,res)=>{

const app = new Application({

projectId:req.body.projectId,
freelancerEmail:req.user.email,
message:req.body.message

})

await app.save()

res.json({message:"Application sent"})

})

router.get("/:projectId",async(req,res)=>{

const apps = await Application.find({projectId:req.params.projectId})

res.json(apps)

})

module.exports = router
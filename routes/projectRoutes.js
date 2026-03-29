const express = require("express")
const Project = require("../models/Project")
const auth = require("../middleware/auth")
const checkRole = require("../middleware/role")

const router = express.Router()

// Post project (client only)
router.post("/", auth, checkRole("client"), async (req,res)=>{

const project = new Project({
title:req.body.title,
description:req.body.description,
budget:req.body.budget,
category:req.body.category,
clientEmail:req.user.email
})

await project.save()

res.json(project)

})

// Get all projects
router.get("/", async(req,res)=>{

const projects = await Project.find()

res.json(projects)

})

module.exports = router
const API="/api"

async function register(){

const name=document.getElementById("name").value
const email=document.getElementById("email").value
const password=document.getElementById("password").value
const role=document.getElementById("role").value

await fetch(API+"/auth/register",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({name,email,password,role})
})

alert("Registered successfully")

}

async function login(){

const email=document.getElementById("email").value
const password=document.getElementById("password").value

const res=await fetch(API+"/auth/login",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({email,password})
})

const data=await res.json()

localStorage.setItem("token",data.token)
localStorage.setItem("role",data.role)
localStorage.setItem("email",email)

window.location="dashboard.html"

}
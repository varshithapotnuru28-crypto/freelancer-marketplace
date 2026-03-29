const API="/api";

async function apply(){

const projectId=localStorage.getItem("projectId")
const message=document.getElementById("msg").value

await fetch(API+"/applications",{

method:"POST",
headers:{
"Content-Type":"application/json",
"authorization":localStorage.getItem("token")
},

body:JSON.stringify({projectId,message})

})

alert("Application sent")

}
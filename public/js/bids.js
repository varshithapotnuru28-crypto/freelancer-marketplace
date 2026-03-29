const API="/api"

async function placeBid(){

const bidAmount=document.getElementById("amount").value
const message=document.getElementById("message").value
const projectId=localStorage.getItem("projectId")

await fetch(API+"/bids",{

method:"POST",
headers:{
"Content-Type":"application/json",
"authorization":localStorage.getItem("token")
},

body:JSON.stringify({
projectId,
bidAmount,
message
})

})

alert("Bid submitted")

}
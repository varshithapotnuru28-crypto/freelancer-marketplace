const API="/api"

async function sendMessage(){

const sender=localStorage.getItem("email")
const receiver=document.getElementById("receiver").value
const message=document.getElementById("message").value

await fetch(API+"/chat",{

method:"POST",
headers:{"Content-Type":"application/json"},

body:JSON.stringify({
sender,
receiver,
message
})

})

alert("Message sent")

}
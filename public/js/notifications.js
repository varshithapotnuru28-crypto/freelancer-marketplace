const API="/api"

async function loadNotifications(){

const email=localStorage.getItem("email")

const res=await fetch(API+"/notifications/"+email)

const notes=await res.json()

const div=document.getElementById("notes")

notes.forEach(n=>{

div.innerHTML+=`<div class="card">${n.message}</div>`

})

}

loadNotifications()
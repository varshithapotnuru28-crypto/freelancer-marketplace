const role=localStorage.getItem("role")

if(role==="client"){

document.getElementById("dashboard").innerHTML=`

<h2>Client Dashboard</h2>

<a href="postproject.html">
<button>Post Project</button>
</a>

<a href="projects.html">
<button>View Projects</button>
</a>

`

}else{

document.getElementById("dashboard").innerHTML=`

<h2>Freelancer Dashboard</h2>

<a href="projects.html">
<button>Browse Projects</button>
</a>

<a href="bids.html">
<button>My Bids</button>
</a>

`

}
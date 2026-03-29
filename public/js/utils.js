function logout(){

localStorage.removeItem("token")
localStorage.removeItem("email")
localStorage.removeItem("role")

window.location="login.html"

}
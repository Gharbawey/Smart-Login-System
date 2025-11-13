var userNameText = document.getElementById("userName");
var logOutIcon = document.getElementById("logOut");

if (localStorage.getItem("username") != null) {
  userNameText.innerHTML = localStorage.getItem("username");
}
function SignOut() {
  document.location.href = "../SignIn/index.html";
  localStorage.removeItem("username")
}
logOutIcon.addEventListener("click", SignOut)

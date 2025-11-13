// HTML Elements
var signInEmailInput = document.getElementById("signInEmail");
var signInPasswordInput = document.getElementById("signInPassword");
var signInbtn = document.getElementById("signInbtn");
var messageText = document.getElementById("message");

// App Variable
var users = JSON.parse(localStorage.getItem("Users")) || [];
// Function
function signIn() {
  if (checkEmailPassword() === true) {
    window.location.href = "../home/index.html";
  } else {
    alertMessage("Invalid email or password", "red");
  }
}
function alertMessage(text, color) {
  messageText.innerHTML = text;
  messageText.style.color = color;
}
function checkEmailPassword() {
  for (var i = 0; i < users.length; i++) {
    if (
      users[i].userEmail === signInEmailInput.value &&
      users[i].userPassword === signInPasswordInput.value
    ) {
      localStorage.setItem("username", users[i].userName)
      return true;
    }
  }
  return false;
}
// Events
signInbtn.addEventListener("click", signIn);

// HTML Elements
var signUpNameInput = document.getElementById("signUpName");
var signUpEmailInput = document.getElementById("signUpEmail");
var signUpPasswordInput = document.getElementById("signUpPassword");
var signUpBtn = document.getElementById("signUpBtn");
var messageText = document.getElementById("message");

// App Variables
var users = JSON.parse(localStorage.getItem("Users")) || [];

// Regex
var nameRegex = /^[A-Za-z][A-Za-z0-9_-]{3,15}$/;
var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var passwordRegex =
  /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#?!@$%^&*-]).{8,}$/;

// Functions
function signUp() {
  var isValid =
    check(nameRegex, signUpNameInput) &&
    check(emailRegex, signUpEmailInput) &&
    check(passwordRegex, signUpPasswordInput);
  if (checkEmailExist() === true) {
    alertMessage("Email already Exist!", "red");
  } else {
    if (isValid) {
      var user = {
        userName: signUpNameInput.value,
        userEmail: signUpEmailInput.value,
        userPassword: signUpPasswordInput.value,
      };
      users.push(user);
      localStorage.setItem("Users", JSON.stringify(users));
      alertMessage("Success!", "green");
      clearForm();
      window.location.href = "./SignIn/index.html";
    } else {
      alertMessage("All inputs must be valid!", "red");
    }
  }
}

function check(regex, input) {
  var value = input.value;
  if (regex.test(value)) {
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
    return true;
  } else {
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    return false;
  }
}

function alertMessage(text, color) {
  messageText.innerHTML = text;
  messageText.style.color = color;
}

function clearForm() {
  signUpNameInput.value = "";
  signUpEmailInput.value = "";
  signUpPasswordInput.value = "";
  signUpNameInput.classList.remove("is-valid", "is-invalid");
  signUpEmailInput.classList.remove("is-valid", "is-invalid");
  signUpPasswordInput.classList.remove("is-valid", "is-invalid");
}
function checkEmailExist() {
  for (var i = 0; i < users.length; i++) {
    if (users[i].userEmail === signUpEmailInput.value) {
      return true;
    }
  }
  return false;
}
// Events
signUpNameInput.addEventListener("input", function () {
  check(nameRegex, signUpNameInput);
});
signUpEmailInput.addEventListener("input", function () {
  check(emailRegex, signUpEmailInput);
});
signUpPasswordInput.addEventListener("input", function () {
  check(passwordRegex, signUpPasswordInput);
});

signUpBtn.addEventListener("click", signUp);

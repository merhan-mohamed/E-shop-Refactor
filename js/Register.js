//Register
const RegisterForm = document.getElementById("RegisterForm")
const RegisterUserName = document.getElementById("RegisterUserName")
const RegisterEmail = document.getElementById("RegisterEmail")
const RegisterPassword = document.getElementById("RegisterPassword")
const SignUP = document.getElementById("SignUP")



SignUP.addEventListener("click" , function(e) {
   e.preventDefault();
  if((RegisterUserName.value === "")|| (RegisterEmail.value === "") || (RegisterPassword.value === "")) {
    alert("Enter Your Data")
  }else{
    localStorage.setItem("User", RegisterUserName.value ),
    localStorage.setItem("Email", RegisterEmail.value  ),
    localStorage.setItem("Password", RegisterPassword.value )
    setTimeout(() => {
      window.location = "Login.html"
    }, 200);
  }
})

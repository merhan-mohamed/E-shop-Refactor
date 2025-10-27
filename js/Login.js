//Sign In
const SignInBtn = document.getElementById("SignIn")
const SignUserName = document.getElementById("userName")
const SignPassword = document.getElementById("password")
const Form = document.getElementById("SignInForm")


SignInBtn.addEventListener("click", function(e){
   e.preventDefault();
  if(SignUserName.value === "" || SignPassword.value === "")
  {
    alert("Fill empty Data")
  }else{
   if((localStorage.getItem("User") === SignUserName.value) && (localStorage.getItem("Password") === SignPassword.value)){
      setTimeout(() => {
        window.location = "index.html"
      }, 200);
      LoginPageWelcome.innerHTML("<p>Welcome</p>")
    
   }else{
       alert("Your are Not Registerd")
   }
  }
})
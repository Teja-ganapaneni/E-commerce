document.getElementById("Register").addEventListener("submit",function(e){
e.preventDefault();
    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let phonenumber=document.getElementById("phonenumber").value;
    let password=document.getElementById("password").value;
    let confirmPassword=document.getElementById("confirmPassword").value;
    let userData={
        name:name,
        email:email,
        phonenumber:phonenumber,
        password:password,
        confirmPassword:confirmPassword
    }
    
      localStorage.setItem("userData",JSON.stringify(userData));
      window.location.href="./login.html";
});

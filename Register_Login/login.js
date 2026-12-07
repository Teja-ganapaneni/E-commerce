document.getElementById("FormContainer").addEventListener("submit",(e)=>{
    e.preventDefault();
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;
    let user=localStorage.getItem("userData");
    if(user.userEmail==email && user.userPassword==password){
        window.location.href="../home/home.html";

    }else
    {
        alert("Invalid Credential !");
        window.location.href="./login.html"
    }
})
function login(){
    let email=document.getElementById("email")
    let password=document.getElementById("password")

    let emailId=email.value.trim()
    let passWord=password.value.trim()

    if(!emailId){
        alert("please enter the email id")
        return;
    }
    if(!passWord){
        alert("please enter the password")
        return;
    }

    let data=JSON.parse(localStorage.getItem("users"))||[]

    for (const element of data) {
        if(element.email!==emailId || element.password!==passWord){
            alert("No credials found.Please enter correct credentials")
            return
        }
        if(element.email===emailId && element.password===passWord){
            localStorage.setItem("loggedinuser", emailId);
            alert("Welcome to Book Library ")
            window.location.href="index.html"
            return;
        }
    }
    alert("Please enter the correct credentials")
}
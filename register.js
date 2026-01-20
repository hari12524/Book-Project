function register(){
    let a=document.createElement("a")
    let email=document.getElementById("email").value
    let name=document.getElementById("user").value
    let password=document.getElementById("password").value

    if(!email){
        alert("please enter the email")
    }else if(!name){
        alert("Please enter the User Name")
    }else if(!password){
        alert("Please enter the Password")
    }

    /*
        here just getting the existing users.And here users refers to the just name
        if any user details exist it will login in
        or it will go back for saving the details
    */
    let user=JSON.parse(localStorage.getItem("users"))|| []

        //here checking if email id is alerady registered or not
    for (const individual of user) {
        if(individual.email===email){
            alert("Email Id is already Exits.please Login in")
            return;
        }
    }

        //here we are appending the user details in 'new_user' object
    let new_user={
        email:email,
        name:name,
        password:password
    }
        //here pushing/saving into the localstorage
    user.push(new_user)

        /*
        here we are storing in local storage in the form of string
        so the data is stored here and in get items directly connected
        */
    localStorage.setItem("users",JSON.stringify(user))
    alert("user Successfully registered")

    window.location.href="login.html"
}
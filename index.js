localStorage.removeItem("loggedinuser");
async function fetching(){
    try {
        let response=await fetch('https://gutendex.com/books')
        let jsonresponse= await response.json()
        console.log(jsonresponse);
        display(jsonresponse.results)
    } catch (error) {
       console.log(error);
        
    }
}
fetching()


let main=document.getElementById("main")

function display(books){
    // main.innerHTML=""
    for (const book of books) {
        let card=document.createElement("div")
        card.id="card"
        let author=book.authors.length>0?book.authors[0].name :"No Author for this book"
        card.innerHTML=`
            <h1>${book.title}</h1>
            <img src='${book.formats['image/jpeg']}' alt='${book.title}'>
            <h1>Author : ${author}</h1>
            <h2>Language: ${book.languages}</h2>
            <p>Description :${book.summaries}</p>
            <button>Read the book</button>
           `
           let btn=card.querySelector("button")
            btn.addEventListener("click",()=>{
            localStorage.setItem("bookid",book.id)
            window.location.href="indexreading.html"
        })
           
        main.appendChild(card)
    }
}
// document.addEventListener("DOMContentLoaded", () => {
//     const auth = document.getElementById("auth");
//     const user = localStorage.getItem("loggedinuser");

//     if(user){
//         auth.innerHTML = `<button class="login" onclick="logout()">Log out</button>`;
//     } else {
//         auth.innerHTML = `<button class="login" onclick="login()">Login</button>
//                           <button class="register" onclick="register()">Register</button>`;
//     }
// });

document.addEventListener("DOMContentLoaded", () => {
    const auth = document.getElementById("auth");
    const user = localStorage.getItem("loggedinuser");

    if (user) {
        auth.innerHTML = `<button class="login" onclick="logout()">Log out</button>`;
    } else {
        auth.innerHTML = `
            <button class="login" onclick="login()">Login</button>
            <button class="register" onclick="register()">Register</button>
        `;
    }
});



function logout() {
    localStorage.removeItem("loggedinuser")
    alert("Log out Successful")
    window.location.href="index.html"
}

function login(){
    window.location.href="login.html"
}
function register(){
    window.location.href="register.html"
}

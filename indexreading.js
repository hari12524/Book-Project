const user = localStorage.getItem("loggedinuser");

if (!user) {
    alert("Please login to read the book");
    window.location.href = "login.html";
}
async function fetching(){
    try {
        let id=localStorage.getItem("bookid")
        let response=await fetch(`https://gutendex.com/books/${id}`)
        let jsonresponse=await response.json()
        single(jsonresponse)
    } catch (error) {
        console.log(error);
        
    }
}
fetching()

let reading=document.getElementById("book-reading")
function single(hello){
    reading.innerHTML=""
        let div=document.createElement("div")
        div.className="pdf"
        let author=hello.authors.length>0?hello.authors[0].name:"No Author for this Book"
        div.innerHTML=`
            <p><b>Author :</b>${author}</p>
            
        `
        let iframe = document.createElement("iframe");
        iframe.src = hello.formats['text/html'];
        iframe.width = "100%";
        iframe.height = "800px"; 
        iframe.style.border = "1px solid #ccc";
        div.appendChild(iframe);

        reading.appendChild(div)
}
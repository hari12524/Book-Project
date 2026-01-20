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
fetching();

const reading = document.getElementById("book-reading");

function single(book) {
    const author = book.authors.length > 0 ? book.authors[0].name : "No Author";
    const htmlUrl = book.formats["text/html"];

    reading.innerHTML = `
        <div class="pdf">
            <h2>${book.title}</h2>
            <p><b>Author:</b> ${author}</p>
            <button id="readBtn">📖 Read Book</button>
            <div id="bookFrameContainer"></div>
        </div>
    `;

    document.getElementById("readBtn").addEventListener("click", () => {
        if (htmlUrl) {
            const container = document.getElementById("bookFrameContainer");
            container.innerHTML = `<iframe src="${htmlUrl}" width="100%" height="600px" style="border:1px solid #ccc; margin-top:20px;"></iframe>`;
        } else {
            alert("No readable version available");
        }
    });
}
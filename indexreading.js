const user = localStorage.getItem("loggedinuser");

if (!user) {
    alert("Please login to read the book");
    window.location.href = "login.html";
}

async function fetching() {
    try {
        let id = localStorage.getItem("bookid");
        let response = await fetch(`https://gutendex.com/books/${id}`);
        let book = await response.json();
        displayBook(book);
    } catch (error) {
        console.log(error);
        alert("Failed to fetch book details");
    }
}

fetching();

const reading = document.getElementById("book-reading");

function displayBook(book) {
    const author = book.authors.length > 0 ? book.authors[0].name : "No Author";

    // Use the HTML version
    const htmlUrl = book.formats["text/html"] || book.formats["text/html; charset=utf-8"];

    reading.innerHTML = `
        <div class="pdf">
            <h2>${book.title}</h2>
            <p><b>Author:</b> ${author}</p>
            <button id="readBtn">📖 Read Book</button>
        </div>
    `;

    document.getElementById("readBtn").addEventListener("click", () => {
        if (!htmlUrl) {
            alert("No readable version available");
            return;
        }

        // Open the HTML book in a new tab (works on GitHub Pages)
        window.open(htmlUrl, "_target");
    });
}

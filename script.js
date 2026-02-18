const container = document.getElementById("cards-container");
const addBtn = document.getElementById("addBookBtn");
const bookDialog = document.getElementById("bookDialog");
const submitBtn = document.getElementById("submitBtn");
const closeBtn = document.getElementById("closeBtn");

const myLibrary = [];

function Book(title, author, pages, hasRead) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.status = hasRead;
}

function addBookToLibrary(title, author, pages, hasRead) {
    const newBook = new Book(title, author, pages, hasRead);
    myLibrary.push(newBook);
}

function displayBooks() {
    container.innerHTML = '';
    myLibrary.forEach(book => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
            <h2>${book.title}</h2>
            <p><strong>Author:</strong> ${book.author}</p>
            <p><strong>Pages:</strong> ${book.pages}</p>
            <p><strong>Status:</strong> ${book.status ? 'Already read' : 'Not read yet'}</p>
            <button class="delete-btn" data-id="${book.id}">Delete</button>
            <button class="toggle-read-btn" data-id="${book.id}">${book.status ? 'Mark as Unread' : 'Mark as Read'}</button>
        `;
        container.appendChild(card);
    })
}

addBookToLibrary('The Great Gatsby', 'F. Scott Fitzgerald', 180, true);
addBookToLibrary('To Kill a Mockingbird', 'Harper Lee', 281, false);
addBookToLibrary('1985', 'George Orwell', 328, true);

displayBooks();

addBtn.addEventListener('click', () => {
    bookDialog.showModal();
});

submitBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const pages = parseInt(document.getElementById('pages').value);
    const hasRead = document.querySelector('input[name="hasRead"]:checked').value === 'yes';
    addBookToLibrary(title, author, pages, hasRead);
    displayBooks();
    bookDialog.close();
})

closeBtn.addEventListener('click', () => {
    bookDialog.close();
})

Book.prototype.toggleReadStatus = function() {
    this.status = !this.status;
}

container.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn')) {
        const bookId = e.target.getAttribute('data-id');
        const bookIndex = myLibrary.findIndex(book => book.id === bookId);
        myLibrary.splice(bookIndex, 1);
        displayBooks();
    } else if (e.target.classList.contains('toggle-read-btn')) {
        const bookId = e.target.getAttribute('data-id');
        const book = myLibrary.find(book => book.id === bookId);
        book.toggleReadStatus();
        displayBooks();
    }
})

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

Book.prototype.toggleReadStatus = function() {
    this.status = !this.status;
}

function addBookToLibrary(title, author, pages, hasRead) {
    const newBook = new Book(title, author, pages, hasRead);
    myLibrary.push(newBook);
}

function updateMeta() {
    const total = myLibrary.length;
    const read = myLibrary.filter(b => b.status).length;
    document.getElementById('total-count').textContent = total;
    document.getElementById('read-count').textContent = read;
    document.getElementById('unread-count').textContent = total - read;
}

function displayBooks() {
    container.innerHTML = '';

    if (myLibrary.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📚</div>
                <p>Your library is empty. Add a book to get started.</p>
            </div>
        `;
        updateMeta();
        return;
    }

    myLibrary.forEach((book, i) => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.style.animationDelay = `${i * 40}ms`;

        const toggleIcon = book.status ? '○' : '✓';
        const toggleTitle = book.status ? 'Mark as unread' : 'Mark as read';

        card.innerHTML = `
            <div class="card-info">
                <h2>${book.title}</h2>
                <div class="card-meta">
                    <span class="author">${book.author}</span>
                    <span class="pages">${book.pages} pages</span>
                </div>
                <span class="status-badge ${book.status ? 'read' : 'unread'}">
                    ${book.status ? 'Read' : 'Unread'}
                </span>
            </div>
            <div class="card-actions">
                <button class="btn-icon toggle-read-btn" data-id="${book.id}" title="${toggleTitle}">${toggleIcon}</button>
                <button class="btn-icon delete delete-btn" data-id="${book.id}" title="Delete book">✕</button>
            </div>
        `;
        container.appendChild(card);
    });

    updateMeta();
}

// Seed data
addBookToLibrary('The Great Gatsby', 'F. Scott Fitzgerald', 180, true);
addBookToLibrary('To Kill a Mockingbird', 'Harper Lee', 281, false);
addBookToLibrary('1984', 'George Orwell', 328, true);

displayBooks();

// Add book button
addBtn.addEventListener('click', () => {
    bookDialog.showModal();
});

// Submit form
submitBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value.trim();
    const author = document.getElementById('author').value.trim();
    const pages = parseInt(document.getElementById('pages').value);
    const checkedRadio = document.querySelector('input[name="hasRead"]:checked');

    if (!title || !author || !pages || !checkedRadio) return;

    const hasRead = checkedRadio.value === 'yes';
    addBookToLibrary(title, author, pages, hasRead);
    displayBooks();
    bookDialog.close();

    // Reset form
    document.getElementById('title').value = '';
    document.getElementById('author').value = '';
    document.getElementById('pages').value = '';
    document.getElementById('noRead').checked = true;
});

// Close button
closeBtn.addEventListener('click', () => {
    bookDialog.close();
});

// Card interactions (delete & toggle)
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
});
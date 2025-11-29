const API_URL = 'http://localhost:5000/books';

// 1. Fetch and Display Books on Load
async function loadBooks() {
    const response = await fetch(API_URL);
    const books = await response.json();
    
    const list = document.getElementById('book-list');
    list.innerHTML = ''; // Clear current list

    books.forEach(book => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span><strong>${book.title}</strong> by ${book.author}</span>
            <button class="delete-btn" onclick="deleteBook('${book._id}')">Delete</button>
        `;
        list.appendChild(li);
    });
}

// 2. Add a New Book
async function addBook() {
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;

    if (!title || !author) return alert('Please fill in both fields');

    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, author })
    });

    // Clear inputs and reload list
    document.getElementById('title').value = '';
    document.getElementById('author').value = '';
    loadBooks();
}

// 3. Delete a Book
async function deleteBook(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    loadBooks();
}

// Load books when the page starts
loadBooks();
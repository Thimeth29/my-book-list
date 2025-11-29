const express = require('express');
const mongoose = require('mongoose'); // New addition
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());

// --- Database Connection ---
const MONGO_URI = "mongodb+srv://admin:thimeth18204@cluster0.ryrsrkp.mongodb.net/?appName=Cluster0";  // PASTE YOUR LINK HERE

mongoose.connect(MONGO_URI)
.then(() => console.log('MongoDB Connected Successfully'))
.catch(err => console.error('MongoDB Connection Error:', err));

// --- Define the Book Model (Schema) ---
// This tells the database what a "Book" looks like
const BookSchema = new mongoose.Schema({
    title: String,
    author: String
});
const Book = mongoose.model('Book', BookSchema);

// --- Routes ---

// 1. Get all books
app.get('/books', async (req, res) => {
    const books = await Book.find();
    res.json(books);
});

// 2. Add a new book
app.post('/books', async (req, res) => {
    const newBook = new Book({
        title: req.body.title,
        author: req.body.author
    });
    await newBook.save();
    res.json(newBook);
});

// 3. Delete a book
app.delete('/books/:id', async (req, res) => {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: 'Book deleted' });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
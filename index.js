const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON
app.use(express.json());

// In-memory book list
let books = [];
let idCounter = 1;

// GET to Retrieve all books
app.get('/books', (req, res) => {
    console.log('Fetched all books');
    res.status(200).json(books);
});

// POST request to  Add a new book
app.post('/books', (req, res) => {
    const { title, author } = req.body;
    const newBook = { id: idCounter++, title, author };
    books.push(newBook);
    console.log(`Added new book:`);
    res.status(201).json(newBook);
});

// PUT /books/:id - Update a book
app.put('/books/:id', (req, res) => {
    const { id } = req.params;
    const { title, author } = req.body;

    const book = books.find(b => b.id === parseInt(id));
    if (!book) {
        return res.status(404).json({ message: 'Book not found' });
    }

    book.title = title;
    book.author = author;
    console.log("Updated Succesfully");
    res.status(200).json(book);
});

// DELETE /books/:id - Delete a book
app.delete('/books/:id', (req, res) => {
    const { id } = req.params;
    const index = books.findIndex(b => b.id === parseInt(id));
    if (index === -1) {
        return res.status(404).json({ message: 'Book not found' });
    }

    books.splice(index, 1);
    console.log("Deleted Succesfully");
    res.status(204).send();
});

// Start server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});

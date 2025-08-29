import Book from '../models/book.js';

// Add a new book (Admin only)
export const addBook = async (req, res) => {
  try {
    const {
      isbn,
      title,
      subtitle,
      authors,
      publisher,
      publicationYear,
      edition,
      language,
      pages,
      genres,
      sectionId,
      description,
      coverImage,
      totalCopies
    } = req.body;

    if (!isbn || !title || !authors || !sectionId || !totalCopies) {
      return res.status(400).json({ message: 'Required fields missing.' });
    }

    // Check if book already exists
    const existingBook = await Book.findOne({ isbn });
    if (existingBook) {
      return res.status(409).json({ message: 'Book with this ISBN already exists.' });
    }

    const book = new Book({
      isbn,
      title,
      subtitle,
      authors,
      publisher,
      publicationYear,
      edition,
      language,
      pages,
      genres,
      sectionId,
      description,
      coverImage,
      totalCopies,
      availableCopies: totalCopies
    });

    await book.save();
    return res.status(201).json({ message: 'Book added successfully!', book });
  } catch (error) {
    console.error('Error adding book:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

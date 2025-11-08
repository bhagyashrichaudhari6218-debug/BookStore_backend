import Book from "../model/book.model.js";
import cloudinary from "../config/cloud.js";

// ✅ Add a new book
export const addBook = async (req, res) => {
  try {
    const { title, author, price, desc, language, stock } = req.body;
    console.log(req.body);

    // Validate input fields
    if (!title || !author || !price || !desc || !language || !stock) {
      return res.status(400).json({
        message: "All fields are required!",
      });
    }

    let imageUrl = undefined;

    // ✅ Handle image upload if provided
    if (req.file) {
      try {
        const base64Image = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;
        const uploadResult = await cloudinary.uploader.upload(base64Image, {
          folder: "books",
        });
        imageUrl = uploadResult.secure_url;
      } catch (error) {
        console.error("Image upload error:", error);
        return res.status(500).json({
          message: "Image upload failed!",
        });
      }
    }

    // ✅ Create new book
    const newBook = await Book.create({
      title,
      author,
      price,
      desc,
      language,
      stock,
      imageUrl,
    });

    res.status(201).json({
      success: true,
      message: "Book created successfully!",
      newBook,
    });
  } catch (error) {
    console.error("Add book error:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

// ✅ Get all books
export const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json({
      success: true,
      count: books.length,
      books,
    });
  } catch (error) {
    console.error("Get all books error:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

// ✅ Get book by ID
export const getBookById = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    res.status(200).json({
      success: true,
      book,
    });
  } catch (error) {
    console.error("Get book by ID error:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

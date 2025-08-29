import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  isbn: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  subtitle: { type: String },
  authors: [{ type: String, required: true }],
  publisher: { type: String },
  publicationYear: { type: Number },
  edition: { type: String },
  language: { type: String, default: "English" },
  pages: { type: Number },
  genres: [{ type: String }],
  sectionId: { type: mongoose.Schema.Types.ObjectId, ref: "Department" },
  description: { type: String },
  coverImage: { type: String },
  totalCopies: { type: Number, default: 1 },
  availableCopies: { type: Number, default: 1 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model("Book", bookSchema);

import mongoose from "mongoose";

const memberSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  dateOfBirth: { type: Date },
  gender: { type: String, enum: ["male", "female", "other"] },
  contactNumber: { type: String },
  address: { type: String },
  memberType: {
    type: String,
    enum: ["student", "faculty", "staff", "public"],
    required: true,
    default: "public"
  },
  membershipId: { type: String, unique: true },
  membershipDate: { type: Date, default: Date.now },
  expiryDate: { type: Date },
  status: { type: String, enum: ["active", "suspended", "expired", "pending"], default: "active" },
  borrowingLimit: { type: Number, default: 5 },
  currentBorrowedBooks: { type: Number, default: 0 },
  totalFines: { type: Number, default: 0 },
  preferences: {
    notifications: {
      email: { type: Boolean, default: true },
      sms: { type: Boolean, default: false }
    },
    language: { type: String, default: "en" }
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export const Member = mongoose.model("Member", memberSchema);

import mongoose from "mongoose";

const fineSchema = new mongoose.Schema({
  memberId: { type: mongoose.Schema.Types.ObjectId, ref: "Member", required: true },
  transactionId: { type: mongoose.Schema.Types.ObjectId, ref: "Transaction" },
  amount: { type: Number, required: true },
  reason: { type: String },
  status: {
    type: String,
    enum: ["pending", "paid", "waived"],
    default: "pending"
  },
  issuedDate: { type: Date, default: Date.now },
  paidDate: { type: Date },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model("Fine", fineSchema);

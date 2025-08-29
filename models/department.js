import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema({
  id: {
    type: mongoose.Schema.Types.ObjectId,
    auto: true,
  },
  name: {
    type: String,
    required: [true, "Section name is required!"],
    trim: true,
  },
  description: {
    type: String,
    required: [true, "Section description is required!"],
    trim: true,
  },
  sectionType: {
    type: String,
    enum: ["General", "Reference", "Children", "Periodicals", "Multimedia", "Special Collection"],
    default: "General",
    required: true,
  },
  location: {
    shelf: { type: String },
    floor: { type: String },
    room: { type: String },
    building: { type: String }
  },
  managerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // For library context, manager can be a staff/admin user
  },
  staff: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // List of staff assigned to this section
  }],
  contactEmail: {
    type: String,
    trim: true,
  },
  contactPhone: {
    type: String,
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  }
});

// Export Department model for library management system
const Department = mongoose.model("Department", departmentSchema);
export default Department;
// Customer.js - Placeholder for Mini CRM Application
import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  company: { type: String },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

export default mongoose.model("Customer", customerSchema);

import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  address:     { type: String, required: true },
  city:        { type: String, required: true },
  pincode:     { type: String, required: true },
  phone1:      { type: String, required: true },
  phone2:      { type: String, default: "" },
  totalAmount: { type: Number, required: true },
  products: [
    {
      name:     { type: String },
      price:    { type: Number },
      quantity: { type: Number },
      image:    { type: String },
      weight:   { type: String },
      type:     { type: String },
    }
  ],
  status: {
    type: String,
    enum: ["Pending", "Confirmed", "Out for Delivery", "Delivered"],
    default: "Pending"
  },
  date: { type: Date, default: Date.now }
});

export default mongoose.model("Order", orderSchema);
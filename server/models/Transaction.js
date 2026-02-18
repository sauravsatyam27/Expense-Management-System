const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    type: {
      type: String,
      enum: ["income", "expense"],
      required: true,
    },

    category: {
      type: String,
      enum: ["Travel","Food","Shopping","Rent","Salary","Freelance","Other"],
      required: true,
    },
    
    date: {
      type: Date,
      default: Date.now,
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },
  },
  
  { timestamps: true }
);

module.exports = mongoose.model("Transaction", transactionSchema);

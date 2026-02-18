const Transaction = require("../models/Transaction");


// ================= CREATE TRANSACTION =================
exports.createTransaction = async (req, res) => {
  try {
    const { type, category, date, amount } = req.body;

    // validation
    if (!type || !category || !date || !amount) {
      return res.status(400).json({
        success: false,
        message: "Enter all the details carefully",
      });
    }

    if (amount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Amount must be greater than 0",
      });
    }

    const transaction = await Transaction.create({
      user: req.user.id,
      type,
      category,
      date,
      amount,
    });

    return res.status(201).json({
      success: true,
      message: "Entry created successfully",
      transaction,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add transaction",
    });
  }
};



// ================= DELETE TRANSACTION =================
exports.deleteTransaction = async (req, res) => {
  try {
    const transactionId = req.params.id;

    if (!req.user?.id) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const deletedTransaction = await Transaction.findOneAndDelete({
      _id: transactionId,
      user: req.user.id,
    });

    if (!deletedTransaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Transaction deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete transaction",
    });
  }
};



// ================= EDIT TRANSACTION =================
exports.editTransaction = async (req, res) => {
  try {
    const transactionId = req.params.id;
    const { type, category, date, amount } = req.body;

    if (!req.user?.id) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    // update only provided fields
    const updateData = {};
    if (type) updateData.type = type;
    if (category) updateData.category = category;
    if (date) updateData.date = date;
    if (amount) updateData.amount = amount;

    const updatedTransaction = await Transaction.findOneAndUpdate(
      {
        _id: transactionId,
        user: req.user.id,
      },
      updateData,
      { new: true }
    );

    if (!updatedTransaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Transaction updated successfully",
      transaction: updatedTransaction,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Transaction edit not possible",
    });
  }
};



// ================= GET ALL TRANSACTIONS =================
exports.getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction
      .find({ user: req.user.id })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      transactions,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get transactions",
    });
  }
};

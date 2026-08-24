const express = require("express")

const { createTransaction, deleteTransaction, editTransaction, getTransactions } = require("../controllers/Transaction")

const router = express.Router()
const auth = require("../middleware/auth");


router.post("/add", auth, createTransaction);
router.delete("/:id", auth, deleteTransaction);
router.put("/:id", auth, editTransaction);
router.get("/", auth, getTransactions);

module.exports = router;
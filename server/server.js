const express = require("express");
const app = express();

require("dotenv").config();

const cookieParser = require("cookie-parser");
const cors = require("cors");

// ================= PORT =================
const PORT = process.env.PORT || 4000;

// ================= DB CONNECTION =================
const { connect } = require("./config/db");
connect();

// ================= MIDDLEWARE =================

// 🔥 CORS FIRST
app.use(
  cors({
    origin: "http://localhost:5173", // frontend port
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// ================= ROUTES =================

const authRoute = require("./routes/authRoutes");
const transactionRoutes = require("./routes/transactionRoutes");

app.use("/api/v1/auth", authRoute);
app.use("/api/v1/transactions", transactionRoutes);

// ================= TEST ROUTE =================
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

// ================= SERVER START =================
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🚀`);
});

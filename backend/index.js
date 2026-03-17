require("dotenv").config();
const express = require("express");
const cors = require("cors");

const { connection } = require("./src/config/database");
const searchRouter = require("./src/router/index");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: "http://localhost:5173" // Vite default
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// DB
connection();

// Routes
app.use("/api/search", searchRouter);

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});


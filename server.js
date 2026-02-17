const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const contactRoutes = require("./routes/contact");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/contact", contactRoutes);


// Test route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log(err));

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

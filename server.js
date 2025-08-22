const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  });

// Feedback Schema
const feedbackSchema = new mongoose.Schema({
  feedback: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Feedback = mongoose.model("Response", feedbackSchema, "responses");

// Routes
app.get("/", (req, res) => {
  res.json({ message: "Printorr Feedback Server is running!" });
});

app.post("/api/feedback", async (req, res) => {
  try {
    const { feedback } = req.body;

    // Create new feedback document
    const newFeedback = new Feedback({
      feedback: feedback,
    });

    // Save to MongoDB
    const savedFeedback = await newFeedback.save();

    res.status(201).json({
      success: true,
      message: "Feedback saved successfully",
    });
  } catch (error) {
    console.error("Error saving feedback:", error);
    res.status(500).json({
      success: false,
      message: "Error saving feedback",
      error: error.message,
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

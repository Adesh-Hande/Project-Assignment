const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" } // optional if you want tasks per user
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", TaskSchema, "tasks"); 

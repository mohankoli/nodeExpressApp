const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      unique: true
    },
    age: Number
  },
  { timestamps: true } // createdAt & updatedAt automatically
);

module.exports = mongoose.model("User", userSchema);
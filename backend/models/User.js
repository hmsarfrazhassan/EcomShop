import mongoose from "mongoose";
import jwt from "jsonwebtoken";

import bcrypt from "bcrypt";
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please enter user name"],
      maxlength: [50, "Name cannot be more than 50 chracters"],
    },
    email: {
      type: String,
      required: [true, "Please enter user email"],
      unique: [true, "Name cannot be more than 50 chracters"],
    },
    password: {
      type: String,
      required: [true, "Please enter user password"],
      minlength: [6, "Password must not be less than 6 chracters"],
      select: false,
    },
    avatar: {
      public_id: String,
      url: String,
    },
    role: {
      type: String,
      default: "úser",
    },
    resetPasswordToken: String,
    resetPasswordExpire: Date,
  },
  { timestamps: true },
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    next();
  }

  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.getJwtToken = function () {
  return jwt.sign({ id: this._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE_TIME,
  });
};

export default mongoose.model("User", userSchema);

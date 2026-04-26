import catchAsyncErrors from "../middlewares/catchAsyncErrors.js";
import User from "../models/User.js";
import ErrorResponse from "../utils/ErrorResponse.js";

export const register = catchAsyncErrors(async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name && !email && !password) {
      return next(
        new ErrorResponse(`User name, email and password are required`, 400),
      );
    }

    const isUser = await User.findOne({ email });
    if (isUser) {
      return next(
        new ErrorResponse(`Use other email and password to register user`, 400),
      );
    }

    const user = await User.create({
      name,
      email,
      password,
    });
    const token = user.getJwtToken();
    console.log(token);
    res.status(201).json({
      success: true,
      message: "User successfully created",
      token,
    });
  } catch (error) {
    next(error);
  }
});

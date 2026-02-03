import { User } from "../model/User.model.js";
import jwt from "jsonwebtoken";
import ApiError from "../Utils/apiError.js";
import AsyncHandler from "../Utils/AsyncHandler.js";

export const verifyToken = AsyncHandler(async (req, res, next) => {
  const token =
    req.cookies?.accessToken ||
    req.headers("Authorization").replace("Bearer", "");

  if (!token) {
    throw new ApiError(401, "You are not authorized to access this route");
  }
  try {
    const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    const user = await User.findById(decodedToken?._id).select(
      "-password -refreshToken -emailVerificationToken -emailVerificationTokenExpiry -passwordResetToken -passwordResetTokenExpiry"
    );
    if (!user) {
      throw new ApiError(401, "user not found");
    }
    req.user = user;
    next();
  } catch (error) {
    throw new ApiError(401, "invalid token or user does not exist");
  }
});

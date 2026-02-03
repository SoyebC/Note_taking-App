import { User } from "../model/User.model.js";
import ApiError from "../Utils/apiError.js";
import AsyncHandler from "../Utils/AsyncHandler.js";
import { sendMail } from "../Utils/sendmail.js";
import { generateOTP } from "../Utils/generateOtp.js";
import jwt from "jsonwebtoken";
const genAccesstokenAndRefreshtoken = async (userId) => {
  try {
    const user = await User.findById(userId);
    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();
    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });
    return { accessToken, refreshToken };
  } catch (error) {
    throw new ApiError(500, "something went wrong while generating token");
  }
};
// Register user
/*Frontend → POST /auth/register
Backend:
  1. Validate input
  2. Check if user already exists
  3. HASH password 
  5. Generate OTP
  4. CREATE user in DB  
  6. Save OTP + expiry
  7. Send OTP email
  8. Send success response */

export const registerUser = AsyncHandler(async (req, res) => {
  const { email, name, password } = req.body;

  console.log(email);

  // 1️⃣ Basic validation
  if (!email || !name || !password) {
    throw new ApiError(400, "Name, email and password are required");
  }

  // 2️⃣ Check existing user
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(409, "User already exists");
  }

  // 3️⃣ Generate OTP (string)
  const OTP = generateOTP().toString();
  console.log(OTP);

  // 4️⃣ Create user FIRST (DB should not depend on email)
  const user = await User.create({
    name,
    email,
    password, // hashed via schema
    otp: OTP,
    otpExpiry: Date.now() + 10 * 60 * 1000,
    isEmailVerified: false,
  });
  console.log(user);

  console.log("USER SAVED IN DB:", user._id);

  // 5️⃣ Try sending email (non-blocking for DB)
  try {
    await sendMail(
      user.email,
      "Verify your email",
      `Your OTP for email verification is ${OTP}. It is valid for 10 minutes.`,
    );
  } catch (error) {
    console.error("EMAIL FAILED:", error.message);
    // ❗ user is still saved, OTP can be resent
  }

  // 6️⃣ Final response (ONLY ONCE)
  res.status(201).json({
    message: "User registered successfully. Please verify your email.",
  });
});

// verify otp
export const verifyOtp = AsyncHandler(async (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    throw new ApiError(400, "Email and OTP are required");
  }

  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(404, "User not found");
  }

  if (user.otp !== otp.toString() || user.otpExpiry < Date.now()) {
    throw new ApiError(400, "Invalid or expired OTP");
  }

  user.isEmailVerified = true;
  user.otp = null;
  user.otpExpiry = null;

  await user.save();

  res.status(200).json({ message: "Email verified successfully" });
});

// Login user

export const LoginUser = AsyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // 1️⃣ Validate input
  if (!email || !password) {
    throw new ApiError(400, "email and password are required");
  }

  // 2️⃣ Find user
  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(404, "user does not exist");
  }

  // 3️⃣ 🔒 CHECK EMAIL VERIFICATION (ADD HERE)
  if (!user.isEmailVerified) {
    throw new ApiError(401, "Please verify your email first");
  }

  // 4️⃣ Compare password
  const isPasswordMatched = await user.comparepassword(password);
  if (!isPasswordMatched) {
    throw new ApiError(401, "invalid credentials");
  }

  // 5️⃣ Generate tokens
  const { accessToken, refreshToken } = await genAccesstokenAndRefreshtoken(
    user._id,
  );

  // 6️⃣ Cookies + response
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: false,
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(200).json({
    accessToken,
    user,
  });
});

// Logout user

export const LogoutUser = AsyncHandler(async (req, res) => {
  const token = req.cookies.refreshToken;
  if (!token) {
    await User.findByIdAndUpdate(
      { refreshToken: token },
      { refreshToken: null },
    );
  }
  res.status(200);
  res.clearCookie("refreshToken");
  res.json({ message: "user logged out successfully" });
});

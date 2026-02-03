import { body } from "express-validator";

export const userRegisterValidator = () => {
  return [
    body("email")
      .trim()
      .notEmpty()
      .withMessage("Email is required")
      .isLowercase()
      .withMessage("Email must be in lowercase")
      .isEmail()
      .withMessage("Invalid email address"),
    body("username")
      .trim()
      .notEmpty()
      .withMessage("Username is required")
      .isLength({ min: 3, max: 30 })
      .withMessage("username must be between 3 and 30 characters"),
    body("password").trim().notEmpty().withMessage("password is required"),
  ];
};

export const userLoginValidator = () => {
  return [
    body("email")
      .trim()
      .optional()
      .isEmail()
      .withMessage("Invalid email address"),

    body("password").trim().notEmpty().withMessage("password is required"),
  ];
};

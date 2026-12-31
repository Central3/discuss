import { body } from "express-validator";

import { handleValidationErrors } from "./validatePost.js";

export const validateComment = [
  body("content")
    .isString()
    .withMessage("Comment must be a string")
    .trim()
    .notEmpty()
    .withMessage("Comment cannot be empty"),
  handleValidationErrors,
];

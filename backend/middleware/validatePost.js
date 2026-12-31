import { param, body, validationResult, matchedData } from "express-validator";

export function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const formatted = errors.array({ onlyFirstError: true }).map((err) => ({
      field: err.path,
      msg: err.msg,
    }));

    return res.status(400).json({ errors: formatted });
  }
  next();
}

export const validatePostId = [
  param("id").isInt().withMessage("Invalid post ID").toInt(),
  handleValidationErrors,
  (req, res, next) => {
    const { id } = matchedData(req);
    req.postId = id;
    next();
  },
];

export const validatePostBody = [
  body("title")
    .isString()
    .withMessage("Title must be a string")
    .trim()
    .notEmpty()
    .withMessage("Title is required"),
  body("content")
    .isString()
    .withMessage("Content must be a string")
    .trim()
    .notEmpty()
    .withMessage("Content is required"),
  handleValidationErrors,
];

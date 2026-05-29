import { validationResult } from "express-validator";
import { ApiError } from "../utils/apiError.js";

export function validate(req, res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const message = errors.array().map((error) => error.msg).join(", ");
    throw new ApiError(400, message);
  }

  next();
}

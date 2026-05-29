import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { pool } from "../config/db.js";
import { ApiError } from "../utils/apiError.js";

export async function protect(req, res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    throw new ApiError(401, "Unauthorized. Token is missing.");
  }

  const token = header.split(" ")[1];

  try {
    const decoded = jwt.verify(token, env.jwt.secret);
    const [users] = await pool.query(
      "SELECT id, name, email, created_at FROM users WHERE id = ?",
      [decoded.id]
    );

    if (users.length === 0) {
      throw new ApiError(401, "Unauthorized. User not found.");
    }

    req.user = users[0];
    next();
  } catch (error) {
    throw new ApiError(401, "Unauthorized. Invalid token.");
  }
}

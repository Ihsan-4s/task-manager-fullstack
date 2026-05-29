import bcrypt from "bcryptjs";
import { pool } from "../config/db.js";
import { ApiError } from "../utils/apiError.js";
import { generateToken } from "../utils/token.js";

export async function register(req, res) {
  const { name, email, password } = req.body;

  const [existing] = await pool.query("SELECT id FROM users WHERE email = ?", [email]);

  if (existing.length > 0) {
    throw new ApiError(409, "Email already registered.");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const [result] = await pool.query(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, email, hashedPassword]
  );

  const user = { id: result.insertId, name, email };
  const token = generateToken(user);

  res.status(201).json({
    success: true,
    message: "Register successful.",
    data: { user, token },
  });
}

export async function login(req, res) {
  const { email, password } = req.body;

  const [users] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);

  if (users.length === 0) {
    throw new ApiError(401, "Invalid email or password.");
  }

  const user = users[0];
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new ApiError(401, "Invalid email or password.");
  }

  const safeUser = {
    id: user.id,
    name: user.name,
    email: user.email,
  };

  res.json({
    success: true,
    message: "Login successful.",
    data: {
      user: safeUser,
      token: generateToken(safeUser),
    },
  });
}

export async function me(req, res) {
  res.json({
    success: true,
    data: { user: req.user },
  });
}

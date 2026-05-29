import bcrypt from "bcryptjs";
import { pool } from "../config/db.js";

const password = await bcrypt.hash("password123", 10);

const [existingUsers] = await pool.query("SELECT id FROM users WHERE email = ?", [
  "demo@example.com",
]);

let userId = existingUsers[0]?.id;

if (!userId) {
  const [result] = await pool.query(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    ["Demo User", "demo@example.com", password]
  );
  userId = result.insertId;
}

const [existingTasks] = await pool.query("SELECT COUNT(*) AS total FROM tasks WHERE user_id = ?", [
  userId,
]);

if (existingTasks[0].total === 0) {
  await pool.query(
    `INSERT INTO tasks (user_id, title, description, status, priority, due_date)
     VALUES
     (?, 'Belajar React', 'Membuat halaman dashboard dan komponen reusable.', 'in_progress', 'high', DATE_ADD(CURDATE(), INTERVAL 3 DAY)),
     (?, 'Setup Backend', 'Membuat REST API Express dengan JWT auth.', 'todo', 'medium', DATE_ADD(CURDATE(), INTERVAL 5 DAY)),
     (?, 'Testing App', 'Cek CRUD task dari frontend sampai database.', 'done', 'low', CURDATE())`,
    [userId, userId, userId]
  );
}

console.log("Seed completed successfully.");
await pool.end();

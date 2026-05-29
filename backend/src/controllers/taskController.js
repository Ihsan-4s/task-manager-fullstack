import { pool } from "../config/db.js";
import { ApiError } from "../utils/apiError.js";

export async function getTasks(req, res) {
  const { status, priority, search } = req.query;

  const conditions = ["user_id = ?"];
  const values = [req.user.id];

  if (status) {
    conditions.push("status = ?");
    values.push(status);
  }

  if (priority) {
    conditions.push("priority = ?");
    values.push(priority);
  }

  if (search) {
    conditions.push("(title LIKE ? OR description LIKE ?)");
    values.push(`%${search}%`, `%${search}%`);
  }

  const [tasks] = await pool.query(
    `SELECT * FROM tasks WHERE ${conditions.join(" AND ")} ORDER BY created_at DESC`,
    values
  );

  res.json({
    success: true,
    data: { tasks },
  });
}

export async function getTaskById(req, res) {
  const [tasks] = await pool.query(
    "SELECT * FROM tasks WHERE id = ? AND user_id = ?",
    [req.params.id, req.user.id]
  );

  if (tasks.length === 0) {
    throw new ApiError(404, "Task not found.");
  }

  res.json({
    success: true,
    data: { task: tasks[0] },
  });
}

export async function createTask(req, res) {
  const { title, description, status, priority, dueDate } = req.body;

  const [result] = await pool.query(
    `INSERT INTO tasks (user_id, title, description, status, priority, due_date)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      req.user.id,
      title,
      description || null,
      status || "todo",
      priority || "medium",
      dueDate || null,
    ]
  );

  const [tasks] = await pool.query("SELECT * FROM tasks WHERE id = ?", [result.insertId]);

  res.status(201).json({
    success: true,
    message: "Task created.",
    data: { task: tasks[0] },
  });
}

export async function updateTask(req, res) {
  const { title, description, status, priority, dueDate } = req.body;

  const [existing] = await pool.query(
    "SELECT id FROM tasks WHERE id = ? AND user_id = ?",
    [req.params.id, req.user.id]
  );

  if (existing.length === 0) {
    throw new ApiError(404, "Task not found.");
  }

  await pool.query(
    `UPDATE tasks
     SET title = ?, description = ?, status = ?, priority = ?, due_date = ?
     WHERE id = ? AND user_id = ?`,
    [
      title,
      description || null,
      status,
      priority,
      dueDate || null,
      req.params.id,
      req.user.id,
    ]
  );

  const [tasks] = await pool.query("SELECT * FROM tasks WHERE id = ?", [req.params.id]);

  res.json({
    success: true,
    message: "Task updated.",
    data: { task: tasks[0] },
  });
}

export async function deleteTask(req, res) {
  const [result] = await pool.query(
    "DELETE FROM tasks WHERE id = ? AND user_id = ?",
    [req.params.id, req.user.id]
  );

  if (result.affectedRows === 0) {
    throw new ApiError(404, "Task not found.");
  }

  res.json({
    success: true,
    message: "Task deleted.",
  });
}

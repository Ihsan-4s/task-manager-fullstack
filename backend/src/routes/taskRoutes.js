import { Router } from "express";
import { body, param, query } from "express-validator";
import {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  updateTask,
} from "../controllers/taskController.js";
import { protect } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";

const router = Router();

const taskValidation = [
  body("title").trim().isLength({ min: 3 }).withMessage("Title must be at least 3 characters."),
  body("description").optional({ values: "falsy" }).isString().withMessage("Description must be text."),
  body("status").isIn(["todo", "in_progress", "done"]).withMessage("Invalid status."),
  body("priority").isIn(["low", "medium", "high"]).withMessage("Invalid priority."),
  body("dueDate").optional({ values: "falsy" }).isISO8601().withMessage("Due date must be a valid date."),
];

router.use(protect);

router.get(
  "/",
  [
    query("status").optional().isIn(["todo", "in_progress", "done"]).withMessage("Invalid status filter."),
    query("priority").optional().isIn(["low", "medium", "high"]).withMessage("Invalid priority filter."),
  ],
  validate,
  getTasks
);

router.get("/:id", [param("id").isInt().withMessage("Invalid task id.")], validate, getTaskById);

router.post("/", taskValidation, validate, createTask);

router.put(
  "/:id",
  [param("id").isInt().withMessage("Invalid task id."), ...taskValidation],
  validate,
  updateTask
);

router.delete("/:id", [param("id").isInt().withMessage("Invalid task id.")], validate, deleteTask);

export default router;

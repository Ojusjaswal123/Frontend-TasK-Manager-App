import express from "express";
import {
  createTask,
  getTasks,
  getAllTasks, // add this for admin
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";

import { protect } from "../middleware/authMiddleware.js"; // updated import
import { authorize } from "../middleware/authorize.js"; // new import

const router = express.Router();

// Create task (user & admin)
router.post("/", protect, authorize(["user", "admin"]), createTask);

// Get all tasks for user
router.get("/", protect, authorize(["user", "admin"]), getTasks);

router.get("/all", protect, authorize(["admin"]), getAllTasks);

router.put("/:id", protect, authorize(["user", "admin"]), updateTask);

router.delete("/:id", protect, authorize(["user", "admin"]), deleteTask);

export default router;

import { Router } from "express";
import {
  createTask,
  deleteTask,
  listTasks,
  updateTaskStatus,
} from "../controllers/tasksController.js";

const router = Router();

router.get("/", listTasks);
router.post("/", createTask);
router.put("/:id", updateTaskStatus);
router.delete("/:id", deleteTask);

export default router;

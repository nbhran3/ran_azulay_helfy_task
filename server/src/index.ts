import cors from "cors";
import express, { Request, Response, NextFunction } from "express";
import * as TasksController from "./controllers/tasks.controller";
import { NotFoundError } from "./errors/NotFoundError";
import {
  createTaskBodySchema,
  deleteTaskParamsSchema,
  toggleTaskParamsSchema,
  updateTaskBodySchema,
  updateTaskParamsSchema,
  validateBody,
  validateParams,
} from "./controllers/tasks.validator";

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

app.get("/api/tasks", TasksController.getAllTasks);
app.post(
  "/api/tasks",
  validateBody(createTaskBodySchema),
  TasksController.createNewTask,
);
app.put(
  "/api/tasks/:id",
  validateParams(updateTaskParamsSchema),
  validateBody(updateTaskBodySchema),
  //@ts-ignore
  TasksController.updateTask,
);
app.delete(
  "/api/tasks/:id",
  validateParams(deleteTaskParamsSchema),
  //@ts-ignore
  TasksController.deleteTask,
);
app.patch(
  "/api/tasks/:id/toggle",
  validateParams(toggleTaskParamsSchema),
  //@ts-ignore
  TasksController.toggleTaskStatus,
);

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof NotFoundError) {
    return res.status(404).json({ error: err.message });
  }
  console.error("Unhandled error:", err);
  res.status(500).json({ error: "Internal server error" });
});

const main = async () => {
  try {
    app.listen(PORT, () => {
      console.log(`Tasks server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start:", error);
    process.exit(1);
  }
};

main();

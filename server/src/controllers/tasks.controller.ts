import type { Request, Response } from "express";
import * as TasksService from "../services/tasks.service.js";
import z from "zod";
import {
  deleteTaskParamsSchema,
  toggleTaskParamsSchema,
  updateTaskParamsSchema,
  createTaskBodySchema,
  updateTaskBodySchema,
} from "./tasks.validator.js";

export const getAllTasks = async (req: Request, res: Response) => {
  res.send(await TasksService.getAllTasks());
};

export const createNewTask = async (
  req: Request<{}, {}, z.infer<typeof createTaskBodySchema>>,
  res: Response,
) => {
  await TasksService.createNewTask(req.body);
  res.status(201).send({});
};

export const updateTask = async (
  req: Request<
    z.infer<typeof updateTaskParamsSchema>,
    {},
    z.infer<typeof updateTaskBodySchema>
  >,
  res: Response,
) => {
  await TasksService.updateTask(req.params.id, req.body);
  res.status(200).send({});
};

export const deleteTask = async (
  req: Request<z.infer<typeof deleteTaskParamsSchema>>,
  res: Response,
) => {
  await TasksService.deleteTask(req.params.id);
  res.status(200).send({});
};

export const toggleTaskStatus = async (
  req: Request<z.infer<typeof toggleTaskParamsSchema>>,
  res: Response,
) => {
  await TasksService.toggleTaskStatus(req.params.id);
  res.status(200).send({});
};

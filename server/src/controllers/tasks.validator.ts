import { Request, Response, NextFunction } from "express";
import z from "zod";

export function validateBody<T extends z.ZodTypeAny>(schema: T) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          error: "Validation failed",
          details: error,
        });
      }
      next(error);
    }
  };
}

export function validateParams<T extends z.ZodTypeAny>(schema: T) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      //@ts-ignore
      req.params = schema.parse(req.params);
      next();
    } catch (error) {
      return res.status(400).json({ error: "Invalid params", details: error });
    }
  };
}

export const toggleTaskParamsSchema = z.object({
    id: z.coerce.number()
})


export const deleteTaskParamsSchema = z.object({
    id: z.coerce.number()
})

export const updateTaskParamsSchema = z.object({
    id: z.coerce.number()
})

export const createTaskBodySchema = z.object({
  title: z.string(),
  description: z.string(),
  completed: z.boolean(),
  priority: z.enum(["low", "medium", "high"]),
});

export const updateTaskBodySchema = z.object({
  title: z.string(),
  description: z.string(),
  completed: z.boolean(),
  priority: z.enum(["low", "medium", "high"]),
});


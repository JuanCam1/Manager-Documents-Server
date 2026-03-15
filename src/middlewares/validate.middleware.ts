import type { NextFunction, Request, RequestHandler, Response } from 'express'
import type { z } from 'zod'



export const validate = <T extends z.ZodTypeAny>(schema: T): RequestHandler =>
  (req: Request, res: Response, next: NextFunction) => {

    const result = schema.safeParse(req.body)

    if (!result.success) {
      res.status(400).json({
        error: "Validation error",
        details: result.error.issues
      })
      return
    }

    req.body = result.data as z.infer<T>

    next()
  }

export const validateParams = <T extends z.ZodType>(schema: T): RequestHandler =>
  (req: Request, res: Response, next: NextFunction) => {

    const result = schema.safeParse(req.params)

    if (!result.success) {
      res.status(400).json({
        error: "Validation error",
        details: result.error.issues
      })
      return
    }

    req.params = result.data as any

    next()
  }
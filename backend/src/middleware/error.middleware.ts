import { config } from "@/config/env";
import { Prisma } from "@prisma/client";
import { NextFunction, Request, Response } from "express";

export interface ApiError extends Error {
  statusCode?: number;
}

export const errorHandler = (
  error: ApiError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let statusCode = error.statusCode || 500;
  let message = error.message || "Internal Server Error";

  // Handle Prisma errors
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      case "P2002":
        statusCode = 409;
        message = "Duplicate field value entered";
        break;
      case "P2014":
        statusCode = 400;
        message = "Invalid ID provided";
        break;
      case "P2003":
        statusCode = 400;
        message = "Invalid input data";
        break;
      default:
        statusCode = 400;
        message = "Database operation failed";
    }
  }

  // Handle Prisma validation errors
  if (error instanceof Prisma.PrismaClientValidationError) {
    statusCode = 400;
    message = "Invalid request data";
  }

  // Log error in development
  if (config.nodeEnv === "development") {
    console.error("Error details:", {
      message: error.message,
      stack: error.stack,
      statusCode,
    });
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(config.nodeEnv === "development" && {
      stack: error.stack,
      details: error,
    }),
  });
};

export const notFoundHandler = (req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
};

export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

import { Request, Response, NextFunction } from "express";

export const requestLogger = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const startTime = Date.now();

  res.on("finish", () => {
    const timeTaken = Date.now() - startTime;
    console.log(
      `${req.method} ${req.originalUrl} - ${res.statusCode} - ${timeTaken}ms`
    );
  });

  next();
};
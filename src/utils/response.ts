import { Response } from "express";
import { ApiResponse, PaginationMeta } from "../types/api.types";

export const sendSuccess = (
  res: Response,
  statusCode: number,
  message: string,
  data?: unknown,
  meta?: PaginationMeta
): void => {
  const responseBody: ApiResponse = {
    success: true,
    message,
  };

  if (data !== undefined) {
    responseBody.data = data;
  }

  if (meta !== undefined) {
    responseBody.meta = meta;
  }

  res.status(statusCode).json(responseBody);
};
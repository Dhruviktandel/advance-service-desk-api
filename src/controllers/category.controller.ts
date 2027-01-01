import { Request, Response } from "express";
import {
  createCategory as createCategoryService,
  listCategories as listCategoriesService,
  getCategoryById as getCategoryByIdService,
  updateCategory as updateCategoryService,
  deleteCategory as deleteCategoryService,
} from "../services/category.service";
import { AppError } from "../utils/AppError";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/response";
import {
  categoryIdParamsSchema,
  createCategorySchema,
  updateCategorySchema,
} from "../validators/category.validation";

export const createCategory = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const result = createCategorySchema.safeParse(req.body);

    if (!result.success) {
      throw new AppError(
        result.error.issues[0]?.message ?? "Invalid category data",
        400,
      );
    }

    const category = await createCategoryService(result.data);
    sendSuccess(res, 201, "Category created successfully", category);
  },
);

export const listCategories = asyncHandler(
  async (_req: Request, res: Response): Promise<void> => {
    const categories = await listCategoriesService();
    sendSuccess(res, 200, "Categories retrieved successfully", categories);
  },
);

export const getCategoryById = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const params = categoryIdParamsSchema.safeParse(req.params);

    if (!params.success) {
      throw new AppError("Invalid category ID", 400);
    }

    const category = await getCategoryByIdService(params.data.id);
    sendSuccess(res, 200, "Category retrieved successfully", category);
  },
);

export const updateCategory = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const params = categoryIdParamsSchema.safeParse(req.params);

    if (!params.success) {
      throw new AppError("Invalid category ID", 400);
    }

    const result = updateCategorySchema.safeParse(req.body);

    if (!result.success) {
      throw new AppError(
        result.error.issues[0]?.message ?? "Invalid category data",
        400,
      );
    }

    const category = await updateCategoryService(params.data.id, result.data);
    sendSuccess(res, 200, "Category updated successfully", category);
  },
);

export const deleteCategory = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const params = categoryIdParamsSchema.safeParse(req.params);

    if (!params.success) {
      throw new AppError("Invalid category ID", 400);
    }

    await deleteCategoryService(params.data.id);
    sendSuccess(res, 200, "Category deleted successfully");
  },
);

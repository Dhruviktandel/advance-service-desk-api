import { prisma } from "../config/prisma";
import { AppError } from "../utils/AppError";
import type {
  CreateCategoryInput,
  UpdateCategoryInput,
} from "../validators/category.validation";

export const createCategory = async (input: CreateCategoryInput) => {
  const existingCategory = await prisma.category.findUnique({
    where: { name: input.name },
  });

  if (existingCategory) {
    throw new AppError("Category name already exists", 409);
  }

  return prisma.category.create({
    data: { name: input.name },
  });
};

export const listCategories = async () => {
  return prisma.category.findMany({
    orderBy: { name: "asc" },
  });
};

export const getCategoryById = async (id: string) => {
  const category = await prisma.category.findUnique({ where: { id } });

  if (!category) {
    throw new AppError("Category not found", 404);
  }

  return category;
};

export const updateCategory = async (
  id: string,
  input: UpdateCategoryInput,
) => {
  const category = await prisma.category.findUnique({ where: { id } });

  if (!category) {
    throw new AppError("Category not found", 404);
  }

  const existingCategory = await prisma.category.findUnique({
    where: { name: input.name },
  });

  if (existingCategory && existingCategory.id !== id) {
    throw new AppError("Category name already exists", 409);
  }

  return prisma.category.update({
    where: { id },
    data: { name: input.name },
  });
};

export const deleteCategory = async (id: string) => {
  const category = await prisma.category.findUnique({ where: { id } });

  if (!category) {
    throw new AppError("Category not found", 404);
  }

  const ticketCount = await prisma.ticket.count({
    where: { categoryId: id },
  });

  if (ticketCount > 0) {
    throw new AppError("Cannot delete a category that has tickets", 409);
  }

  await prisma.category.delete({ where: { id } });
};

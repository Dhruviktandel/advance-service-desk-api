export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  data?: unknown;
  meta?: PaginationMeta;
}
export type ResponseAPI<T> = {
  items: T[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
};

export type ApiError = {
  message: string;
  status?: number;
  statusText?: string;
};

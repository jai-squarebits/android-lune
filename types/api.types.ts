export interface ApiError {
  message: string;
  status: number | null;
  code: string;
  data?: any;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T;
}

export interface PaginatedResponse<T = any> {
  success: boolean;
  message: string;
  data: T[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
  };
}

export interface ApiRequestConfig {
  successToast?: boolean;
  errorToast?: boolean;
  [key: string]: any;
}

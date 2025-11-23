export type User = {
  id: number;
  name: string;
  created_at: Date;
};

export type ApiResponse<T> = {
  data: T;
  message: string;
  status: number;
};
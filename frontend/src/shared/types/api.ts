export type ApiEnvelope<T> = {
  code: number;
  message: string;
  requestId: string;
  data: T;
};

export type PagedData<T> = {
  page: number;
  pageSize: number;
  total: number;
  items: T[];
};

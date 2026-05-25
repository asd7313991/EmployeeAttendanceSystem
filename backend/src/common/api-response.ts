export type ApiResponse<T> = {
  code: number;
  message: string;
  requestId: string;
  data: T;
};

export const ok = <T>(data: T): ApiResponse<T> => ({
  code: 0,
  message: 'ok',
  requestId: '',
  data,
});

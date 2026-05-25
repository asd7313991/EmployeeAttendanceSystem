export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type ApiRequest<TBody = unknown> = {
  path: string;
  method: HttpMethod;
  body?: TBody;
  token?: string;
};

export async function request<TResponse>(input: ApiRequest): Promise<TResponse> {
  throw new Error(`HTTP client skeleton only. Implement request: ${input.method} ${input.path}`);
}

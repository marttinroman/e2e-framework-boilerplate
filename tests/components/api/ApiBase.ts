import type { APIRequestContext, APIResponse } from '@playwright/test';
import { TestContext } from '@components/TestContext';

export interface RequestOptions {
  headers?: Record<string, string>
  data?: unknown
}

export class ApiBase extends TestContext {
  protected readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    super();
    this.request = request;
  }

  async get(path: string, options?: RequestOptions): Promise<APIResponse> {
    return this.request.get(`${this.config.apiBaseUrl}${path}`, {
      headers: options?.headers,
    });
  }

  async post(path: string, options?: RequestOptions): Promise<APIResponse> {
    return this.request.post(`${this.config.apiBaseUrl}${path}`, {
      headers: options?.headers,
      data: options?.data,
    });
  }

  async delete(path: string, options?: RequestOptions): Promise<APIResponse> {
    return this.request.delete(`${this.config.apiBaseUrl}${path}`, {
      headers: options?.headers,
    });
  }
}

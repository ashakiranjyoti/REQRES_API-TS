// api/reqresClient.ts
// API helper class wrapping ReqRes endpoints using Playwright's request fixture.

import { APIRequestContext, APIResponse } from '@playwright/test';
import logger from '../utils/logger';

export interface ClientResponse {
  response: APIResponse;
  startTime: number;
}

export class ReqResClient {
  private readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  // GET /users?page=2
  async getUsers(page: number = 2): Promise<ClientResponse> {
    logger.step(`GET /users?page=${page}`);
    const startTime = Date.now();
    const response = await this.request.get('/users', {
      params: { page },
    });
    return { response, startTime };
  }

  // POST /users
  async createUser(payload: Record<string, unknown>): Promise<ClientResponse> {
    logger.step('POST /users (create user)');
    const startTime = Date.now();
    const response = await this.request.post('/users', {
      data: payload,
    });
    return { response, startTime };
  }

  // PUT /users/{id}
  async updateUser(id: number, payload: Record<string, unknown>): Promise<ClientResponse> {
    logger.step(`PUT /users/${id} (update user)`);
    const startTime = Date.now();
    const response = await this.request.put(`/users/${id}`, {
      data: payload,
    });
    return { response, startTime };
  }

  // DELETE /users/{id}
  async deleteUser(id: number): Promise<ClientResponse> {
    logger.step(`DELETE /users/${id}`);
    const startTime = Date.now();
    const response = await this.request.delete(`/users/${id}`);
    return { response, startTime };
  }
}

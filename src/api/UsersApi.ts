import { APIRequestContext, APIResponse } from '@playwright/test';
import { apiConfig } from '../config/apiConfig';

/**
 * API service object: keeps endpoint paths and request operations in one reusable class.
 * For API automation, this is the service-layer equivalent of Page Object Model (POM).
 */
export class UsersApi {
  constructor(private readonly request: APIRequestContext) {}

  getUser(userId: number): Promise<APIResponse> {
    return this.request.get(`${apiConfig.usersEndpoint}/${userId}`);
  }

  getAllUsers(): Promise<APIResponse> {
    return this.request.get(apiConfig.usersEndpoint);
  }

  createUser(payload: Record<string, unknown>): Promise<APIResponse> {
    return this.request.post(apiConfig.usersEndpoint, { data: payload });
  }
}
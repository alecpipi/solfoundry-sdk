/**
 * User resource operations
 * @module resources
 */

import { SolFoundryClient } from '../client/SolFoundryClient';
import {
  User,
  ApiResponse,
  UserProfile
} from '../types';

/**
 * Resource class for user operations
 */
export class UserResource {
  /** API client instance */
  private client: SolFoundryClient;

  /**
   * Creates a new UserResource
   * @param client - SolFoundryClient instance
   */
  constructor(client: SolFoundryClient) {
    this.client = client;
  }

  /**
   * Gets the current authenticated user
   * @returns Current user details
   * 
   * @example
   * ```typescript
   * const user = await client.users.me();
   * console.log(user.username);
   * ```
   */
  public async me(): Promise<ApiResponse<User>> {
    return this.client.get<User>('/users/me');
  }

  /**
   * Gets a user by ID
   * @param userId - User identifier
   * @returns User details
   * 
   * @example
   * ```typescript
   * const user = await client.users.get('user-123');
   * ```
   */
  public async get(userId: string): Promise<ApiResponse<User>> {
    return this.client.get<User>(`/users/${userId}`);
  }

  /**
   * Gets a user by wallet address
   * @param walletAddress - Wallet address
   * @returns User details
   * 
   * @example
   * ```typescript
   * const user = await client.users.getByWallet('0x1234...');
   * ```
   */
  public async getByWallet(walletAddress: string): Promise<ApiResponse<User>> {
    return this.client.get<User>(`/users/wallet/${walletAddress}`);
  }

  /**
   * Updates the current user's profile
   * @param profileData - Profile update data
   * @returns Updated user
   * 
   * @example
   * ```typescript
   * const updated = await client.users.updateProfile({
   *   displayName: 'New Name',
   *   bio: 'Full-stack developer...'
   * });
   * ```
   */
  public async updateProfile(profileData: Partial<UserProfile>): Promise<ApiResponse<User>> {
    return this.client.patch<User>('/users/me', { profile: profileData });
  }

  /**
   * Lists all users (admin only)
   * @param params - Query parameters
   * @returns List of users
   */
  public async list(params?: { page?: number; limit?: number }): Promise<ApiResponse<User[]>> {
    const queryParams = new URLSearchParams();
    
    if (params) {
      if (params.page) queryParams.append('page', params.page.toString());
      if (params.limit) queryParams.append('limit', params.limit.toString());
    }

    const queryString = queryParams.toString();
    const path = queryString ? `/users?${queryString}` : '/users';
    
    return this.client.get<User[]>(path);
  }

  /**
   * Gets user statistics
   * @param userId - User identifier (optional, defaults to current user)
   * @returns User statistics
   */
  public async getStats(userId?: string): Promise<ApiResponse<{
    totalBountiesCreated: number;
    totalBountiesCompleted: number;
    totalSubmissions: number;
    totalEarnings: number;
    reputation: number;
  }>> {
    const path = userId ? `/users/${userId}/stats` : '/users/me/stats';
    return this.client.get(path);
  }
}

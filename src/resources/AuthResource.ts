/**
 * Authentication resource operations
 * @module resources
 */

import { SolFoundryClient } from '../client/SolFoundryClient';
import {
  AuthCredentials,
  AuthTokens,
  ApiResponse
} from '../types';

/**
 * Resource class for authentication operations
 */
export class AuthResource {
  /** API client instance */
  private client: SolFoundryClient;

  /**
   * Creates a new AuthResource
   * @param client - SolFoundryClient instance
   */
  constructor(client: SolFoundryClient) {
    this.client = client;
  }

  /**
   * Generates a nonce for wallet authentication
   * @param walletAddress - Wallet address
   * @returns Nonce for signing
   * 
   * @example
   * ```typescript
   * const { data } = await client.auth.getNonce('0x1234...');
   * const nonce = data.nonce;
   * ```
   */
  public async getNonce(walletAddress: string): Promise<ApiResponse<{ nonce: string }>> {
    return this.client.post<{ nonce: string }>('/auth/nonce', { walletAddress });
  }

  /**
   * Authenticates a user with wallet credentials
   * @param credentials - Authentication credentials
   * @returns Authentication tokens
   * 
   * @example
   * ```typescript
   * const { data } = await client.auth.login({
   *   walletAddress: '0x1234...',
   *   signedMessage: '0x...',
   *   nonce: 'random-nonce'
   * });
   * 
   * // Set the access token for subsequent requests
   * client.setAuthToken(data.accessToken);
   * ```
   */
  public async login(credentials: AuthCredentials): Promise<ApiResponse<AuthTokens>> {
    return this.client.post<AuthTokens>('/auth/login', credentials);
  }

  /**
   * Refreshes the access token
   * @param refreshToken - Refresh token
   * @returns New authentication tokens
   * 
   * @example
   * ```typescript
   * const { data } = await client.auth.refresh(refreshToken);
   * client.setAuthToken(data.accessToken);
   * ```
   */
  public async refresh(refreshToken: string): Promise<ApiResponse<AuthTokens>> {
    return this.client.post<AuthTokens>('/auth/refresh', { refreshToken });
  }

  /**
   * Logs out the current user
   * @returns Success response
   * 
   * @example
   * ```typescript
   * await client.auth.logout();
   * client.clearAuthToken();
   * ```
   */
  public async logout(): Promise<ApiResponse<void>> {
    return this.client.post<void>('/auth/logout');
  }

  /**
   * Verifies if the current token is valid
   * @returns Verification result
   * 
   * @example
   * ```typescript
   * const { data } = await client.auth.verify();
   * console.log(data.valid); // true or false
   * ```
   */
  public async verify(): Promise<ApiResponse<{ valid: boolean }>> {
    return this.client.get<{ valid: boolean }>('/auth/verify');
  }
}

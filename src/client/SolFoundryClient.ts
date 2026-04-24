/**
 * Main client for SolFoundry API
 * @module client
 */

import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import {
  SDKConfig,
  ApiResponse,
  AuthTokens,
  AuthCredentials,
  User,
  Bounty,
  Submission,
  BountyListParams,
  SubmissionListParams,
  PaginationInfo
} from '../types';
import { BountyResource } from '../resources/BountyResource';
import { SubmissionResource } from '../resources/SubmissionResource';
import { UserResource } from '../resources/UserResource';
import { AuthResource } from '../resources/AuthResource';
import { SolFoundryError } from '../utils/errors';

/**
 * Main client class for interacting with the SolFoundry API
 * 
 * @example
 * ```typescript
 * const client = new SolFoundryClient({
 *   baseUrl: 'https://api.solfoundry.io',
 *   apiVersion: 'v1'
 * });
 * 
 * // Authenticate
 * await client.auth.login(credentials);
 * 
 * // List bounties
 * const bounties = await client.bounties.list({ status: BountyStatus.OPEN });
 * ```
 */
export class SolFoundryClient {
  /** Axios instance for HTTP requests */
  private httpClient: AxiosInstance;
  
  /** SDK configuration */
  private config: SDKConfig;
  
  /** Bounty resource handler */
  public bounties: BountyResource;
  
  /** Submission resource handler */
  public submissions: SubmissionResource;
  
  /** User resource handler */
  public users: UserResource;
  
  /** Authentication resource handler */
  public auth: AuthResource;

  /**
   * Creates a new SolFoundryClient instance
   * @param config - SDK configuration options
   */
  constructor(config: SDKConfig) {
    this.config = {
      apiVersion: 'v1',
      timeout: 30000,
      retryAttempts: 3,
      ...config
    };

    this.httpClient = axios.create({
      baseURL: `${this.config.baseUrl}/${this.config.apiVersion}`,
      timeout: this.config.timeout,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });

    // Add request interceptor for authentication
    this.httpClient.interceptors.request.use(
      (config) => {
        if (this.config.authToken) {
          config.headers.Authorization = `Bearer ${this.config.authToken}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Add response interceptor for error handling
    this.httpClient.interceptors.response.use(
      (response) => response,
      (error) => this.handleError(error)
    );

    // Initialize resources
    this.bounties = new BountyResource(this);
    this.submissions = new SubmissionResource(this);
    this.users = new UserResource(this);
    this.auth = new AuthResource(this);
  }

  /**
   * Makes an HTTP GET request
   * @param path - API endpoint path
   * @param config - Axios request configuration
   * @returns API response
   */
  public async get<T>(path: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response: AxiosResponse<ApiResponse<T>> = await this.httpClient.get(path, config);
    return response.data;
  }

  /**
   * Makes an HTTP POST request
   * @param path - API endpoint path
   * @param data - Request body data
   * @param config - Axios request configuration
   * @returns API response
   */
  public async post<T>(path: string, data?: unknown, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response: AxiosResponse<ApiResponse<T>> = await this.httpClient.post(path, data, config);
    return response.data;
  }

  /**
   * Makes an HTTP PUT request
   * @param path - API endpoint path
   * @param data - Request body data
   * @param config - Axios request configuration
   * @returns API response
   */
  public async put<T>(path: string, data?: unknown, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response: AxiosResponse<ApiResponse<T>> = await this.httpClient.put(path, data, config);
    return response.data;
  }

  /**
   * Makes an HTTP PATCH request
   * @param path - API endpoint path
   * @param data - Request body data
   * @param config - Axios request configuration
   * @returns API response
   */
  public async patch<T>(path: string, data?: unknown, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response: AxiosResponse<ApiResponse<T>> = await this.httpClient.patch(path, data, config);
    return response.data;
  }

  /**
   * Makes an HTTP DELETE request
   * @param path - API endpoint path
   * @param config - Axios request configuration
   * @returns API response
   */
  public async delete<T>(path: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response: AxiosResponse<ApiResponse<T>> = await this.httpClient.delete(path, config);
    return response.data;
  }

  /**
   * Sets the authentication token
   * @param token - JWT access token
   */
  public setAuthToken(token: string): void {
    this.config.authToken = token;
  }

  /**
   * Clears the authentication token
   */
  public clearAuthToken(): void {
    this.config.authToken = undefined;
  }

  /**
   * Gets the current configuration
   * @returns SDK configuration
   */
  public getConfig(): SDKConfig {
    return { ...this.config };
  }

  /**
   * Handles HTTP errors
   * @param error - Axios error object
   * @throws SolFoundryError
   */
  private handleError(error: unknown): never {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      const message = error.response?.data?.error || error.message;
      
      throw new SolFoundryError(
        message,
        status,
        error.response?.data
      );
    }
    
    throw new SolFoundryError('Unknown error occurred');
  }
}

/**
 * Bounty resource operations
 * @module resources
 */

import { SolFoundryClient } from '../client/SolFoundryClient';
import {
  Bounty,
  BountyListParams,
  ApiResponse,
  BountyStatus,
  BountyTier
} from '../types';

/**
 * Resource class for bounty operations
 */
export class BountyResource {
  /** API client instance */
  private client: SolFoundryClient;

  /**
   * Creates a new BountyResource
   * @param client - SolFoundryClient instance
   */
  constructor(client: SolFoundryClient) {
    this.client = client;
  }

  /**
   * Lists bounties with optional filtering
   * @param params - Query parameters
   * @returns List of bounties with pagination
   * 
   * @example
   * ```typescript
   * const result = await client.bounties.list({
   *   status: BountyStatus.OPEN,
   *   tier: BountyTier.T3,
   *   limit: 20
   * });
   * ```
   */
  public async list(params?: BountyListParams): Promise<ApiResponse<Bounty[]>> {
    const queryParams = new URLSearchParams();
    
    if (params) {
      if (params.status) queryParams.append('status', params.status);
      if (params.tier) queryParams.append('tier', params.tier);
      if (params.domain) queryParams.append('domain', params.domain);
      if (params.search) queryParams.append('search', params.search);
      if (params.page) queryParams.append('page', params.page.toString());
      if (params.limit) queryParams.append('limit', params.limit.toString());
      if (params.sortBy) queryParams.append('sortBy', params.sortBy);
      if (params.sortOrder) queryParams.append('sortOrder', params.sortOrder);
    }

    const queryString = queryParams.toString();
    const path = queryString ? `/bounties?${queryString}` : '/bounties';
    
    return this.client.get<Bounty[]>(path);
  }

  /**
   * Gets a single bounty by ID
   * @param bountyId - Bounty identifier
   * @returns Bounty details
   * 
   * @example
   * ```typescript
   * const bounty = await client.bounties.get('bounty-123');
   * ```
   */
  public async get(bountyId: string): Promise<ApiResponse<Bounty>> {
    return this.client.get<Bounty>(`/bounties/${bountyId}`);
  }

  /**
   * Creates a new bounty
   * @param bountyData - Bounty creation data
   * @returns Created bounty
   * 
   * @example
   * ```typescript
   * const newBounty = await client.bounties.create({
   *   title: 'New Feature Implementation',
   *   description: 'Implement a new feature...',
   *   reward: 100000,
   *   tokenType: '$FNDRY',
   *   tier: BountyTier.T3,
   *   domain: ['backend'],
   *   acceptanceCriteria: ['Criteria 1', 'Criteria 2'],
   *   githubUrl: 'https://github.com/...'
   * });
   * ```
   */
  public async create(bountyData: Partial<Bounty>): Promise<ApiResponse<Bounty>> {
    return this.client.post<Bounty>('/bounties', bountyData);
  }

  /**
   * Updates an existing bounty
   * @param bountyId - Bounty identifier
   * @param bountyData - Bounty update data
   * @returns Updated bounty
   */
  public async update(bountyId: string, bountyData: Partial<Bounty>): Promise<ApiResponse<Bounty>> {
    return this.client.patch<Bounty>(`/bounties/${bountyId}`, bountyData);
  }

  /**
   * Deletes a bounty
   * @param bountyId - Bounty identifier
   * @returns Success response
   */
  public async delete(bountyId: string): Promise<ApiResponse<void>> {
    return this.client.delete<void>(`/bounties/${bountyId}`);
  }

  /**
   * Claims a bounty for the authenticated user
   * @param bountyId - Bounty identifier
   * @returns Updated bounty
   */
  public async claim(bountyId: string): Promise<ApiResponse<Bounty>> {
    return this.client.post<Bounty>(`/bounties/${bountyId}/claim`);
  }

  /**
   * Releases a claimed bounty
   * @param bountyId - Bounty identifier
   * @returns Updated bounty
   */
  public async release(bountyId: string): Promise<ApiResponse<Bounty>> {
    return this.client.post<Bounty>(`/bounties/${bountyId}/release`);
  }

  /**
   * Completes a bounty
   * @param bountyId - Bounty identifier
   * @returns Updated bounty
   */
  public async complete(bountyId: string): Promise<ApiResponse<Bounty>> {
    return this.client.post<Bounty>(`/bounties/${bountyId}/complete`);
  }

  /**
   * Lists bounties created by a specific user
   * @param userId - User identifier
   * @param params - Query parameters
   * @returns List of bounties
   */
  public async listByCreator(userId: string, params?: Omit<BountyListParams, 'creator'>): Promise<ApiResponse<Bounty[]>> {
    const queryParams = new URLSearchParams();
    
    if (params) {
      if (params.status) queryParams.append('status', params.status);
      if (params.page) queryParams.append('page', params.page.toString());
      if (params.limit) queryParams.append('limit', params.limit.toString());
    }

    const queryString = queryParams.toString();
    const path = queryString 
      ? `/users/${userId}/bounties?${queryString}` 
      : `/users/${userId}/bounties`;
    
    return this.client.get<Bounty[]>(path);
  }

  /**
   * Lists bounties assigned to a specific user
   * @param userId - User identifier
   * @param params - Query parameters
   * @returns List of bounties
   */
  public async listByAssignee(userId: string, params?: Omit<BountyListParams, 'assignee'>): Promise<ApiResponse<Bounty[]>> {
    const queryParams = new URLSearchParams();
    
    if (params) {
      if (params.status) queryParams.append('status', params.status);
      if (params.page) queryParams.append('page', params.page.toString());
      if (params.limit) queryParams.append('limit', params.limit.toString());
    }

    const queryString = queryParams.toString();
    const path = queryString 
      ? `/users/${userId}/assigned-bounties?${queryString}` 
      : `/users/${userId}/assigned-bounties`;
    
    return this.client.get<Bounty[]>(path);
  }
}

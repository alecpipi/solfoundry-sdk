/**
 * Submission resource operations
 * @module resources
 */

import { SolFoundryClient } from '../client/SolFoundryClient';
import {
  Submission,
  SubmissionListParams,
  ApiResponse,
  SubmissionStatus
} from '../types';

/**
 * Resource class for submission operations
 */
export class SubmissionResource {
  /** API client instance */
  private client: SolFoundryClient;

  /**
   * Creates a new SubmissionResource
   * @param client - SolFoundryClient instance
   */
  constructor(client: SolFoundryClient) {
    this.client = client;
  }

  /**
   * Lists submissions with optional filtering
   * @param params - Query parameters
   * @returns List of submissions with pagination
   * 
   * @example
   * ```typescript
   * const result = await client.submissions.list({
   *   bountyId: 'bounty-123',
   *   status: SubmissionStatus.PENDING,
   *   limit: 20
   * });
   * ```
   */
  public async list(params?: SubmissionListParams): Promise<ApiResponse<Submission[]>> {
    const queryParams = new URLSearchParams();
    
    if (params) {
      if (params.bountyId) queryParams.append('bountyId', params.bountyId);
      if (params.submitterId) queryParams.append('submitterId', params.submitterId);
      if (params.status) queryParams.append('status', params.status);
      if (params.page) queryParams.append('page', params.page.toString());
      if (params.limit) queryParams.append('limit', params.limit.toString());
    }

    const queryString = queryParams.toString();
    const path = queryString ? `/submissions?${queryString}` : '/submissions';
    
    return this.client.get<Submission[]>(path);
  }

  /**
   * Gets a single submission by ID
   * @param submissionId - Submission identifier
   * @returns Submission details
   * 
   * @example
   * ```typescript
   * const submission = await client.submissions.get('submission-123');
   * ```
   */
  public async get(submissionId: string): Promise<ApiResponse<Submission>> {
    return this.client.get<Submission>(`/submissions/${submissionId}`);
  }

  /**
   * Creates a new submission for a bounty
   * @param bountyId - Bounty identifier
   * @param submissionData - Submission data
   * @returns Created submission
   * 
   * @example
   * ```typescript
   * const submission = await client.submissions.create('bounty-123', {
   *   prUrl: 'https://github.com/.../pull/123',
   *   description: 'Implemented the feature as requested...'
   * });
   * ```
   */
  public async create(
    bountyId: string, 
    submissionData: { prUrl: string; description: string }
  ): Promise<ApiResponse<Submission>> {
    return this.client.post<Submission>(`/bounties/${bountyId}/submissions`, submissionData);
  }

  /**
   * Updates an existing submission
   * @param submissionId - Submission identifier
   * @param submissionData - Submission update data
   * @returns Updated submission
   */
  public async update(
    submissionId: string, 
    submissionData: Partial<Submission>
  ): Promise<ApiResponse<Submission>> {
    return this.client.patch<Submission>(`/submissions/${submissionId}`, submissionData);
  }

  /**
   * Deletes a submission
   * @param submissionId - Submission identifier
   * @returns Success response
   */
  public async delete(submissionId: string): Promise<ApiResponse<void>> {
    return this.client.delete<void>(`/submissions/${submissionId}`);
  }

  /**
   * Reviews a submission (approves, rejects, or requests changes)
   * @param submissionId - Submission identifier
   * @param reviewData - Review data
   * @returns Updated submission
   * 
   * @example
   * ```typescript
   * const reviewed = await client.submissions.review('submission-123', {
   *   status: SubmissionStatus.APPROVED,
   *   comments: 'Great work! Approved for payment.'
   * });
   * ```
   */
  public async review(
    submissionId: string,
    reviewData: {
      status: SubmissionStatus.APPROVED | SubmissionStatus.REJECTED | SubmissionStatus.NEEDS_CHANGES;
      comments?: string;
    }
  ): Promise<ApiResponse<Submission>> {
    return this.client.post<Submission>(`/submissions/${submissionId}/review`, reviewData);
  }

  /**
   * Processes payment for an approved submission
   * @param submissionId - Submission identifier
   * @param paymentData - Payment transaction data
   * @returns Updated submission
   */
  public async processPayment(
    submissionId: string,
    paymentData: { txHash: string }
  ): Promise<ApiResponse<Submission>> {
    return this.client.post<Submission>(`/submissions/${submissionId}/pay`, paymentData);
  }

  /**
   * Lists submissions for a specific bounty
   * @param bountyId - Bounty identifier
   * @param params - Query parameters
   * @returns List of submissions
   */
  public async listByBounty(
    bountyId: string, 
    params?: Omit<SubmissionListParams, 'bountyId'>
  ): Promise<ApiResponse<Submission[]>> {
    const queryParams = new URLSearchParams();
    
    if (params) {
      if (params.status) queryParams.append('status', params.status);
      if (params.page) queryParams.append('page', params.page.toString());
      if (params.limit) queryParams.append('limit', params.limit.toString());
    }

    const queryString = queryParams.toString();
    const path = queryString 
      ? `/bounties/${bountyId}/submissions?${queryString}` 
      : `/bounties/${bountyId}/submissions`;
    
    return this.client.get<Submission[]>(path);
  }

  /**
   * Lists submissions by a specific user
   * @param userId - User identifier
   * @param params - Query parameters
   * @returns List of submissions
   */
  public async listByUser(
    userId: string, 
    params?: Omit<SubmissionListParams, 'submitterId'>
  ): Promise<ApiResponse<Submission[]>> {
    const queryParams = new URLSearchParams();
    
    if (params) {
      if (params.status) queryParams.append('status', params.status);
      if (params.page) queryParams.append('page', params.page.toString());
      if (params.limit) queryParams.append('limit', params.limit.toString());
    }

    const queryString = queryParams.toString();
    const path = queryString 
      ? `/users/${userId}/submissions?${queryString}` 
      : `/users/${userId}/submissions`;
    
    return this.client.get<Submission[]>(path);
  }
}

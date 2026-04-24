/**
 * Core types for SolFoundry SDK
 * @module types
 */

/**
 * Represents a user in the SolFoundry system
 */
export interface User {
  /** Unique identifier */
  id: string;
  /** Wallet address */
  walletAddress: string;
  /** Username */
  username: string;
  /** Email address */
  email?: string;
  /** User profile data */
  profile?: UserProfile;
  /** Account creation timestamp */
  createdAt: string;
  /** Last update timestamp */
  updatedAt: string;
}

/**
 * User profile information
 */
export interface UserProfile {
  /** Display name */
  displayName?: string;
  /** Avatar URL */
  avatarUrl?: string;
  /** Bio/description */
  bio?: string;
  /** Social links */
  socialLinks?: SocialLinks;
  /** Skills/technologies */
  skills?: string[];
}

/**
 * Social media links
 */
export interface SocialLinks {
  /** GitHub profile */
  github?: string;
  /** Twitter/X profile */
  twitter?: string;
  /** Discord username */
  discord?: string;
  /** Website URL */
  website?: string;
}

/**
 * Bounty status enumeration
 */
export enum BountyStatus {
  /** Bounty is open for submissions */
  OPEN = 'open',
  /** Bounty is currently being worked on */
  IN_PROGRESS = 'in_progress',
  /** Bounty is completed */
  COMPLETED = 'completed',
  /** Bounty is cancelled */
  CANCELLED = 'cancelled',
  /** Bounty is on hold */
  ON_HOLD = 'on_hold'
}

/**
 * Bounty tier enumeration
 */
export enum BountyTier {
  /** Entry level - T1 */
  T1 = 'T1',
  /** Intermediate - T2 */
  T2 = 'T2',
  /** Advanced - T3 */
  T3 = 'T3',
  /** Expert - T4 */
  T4 = 'T4'
}

/**
 * Represents a bounty in the SolFoundry system
 */
export interface Bounty {
  /** Unique identifier */
  id: string;
  /** Bounty title */
  title: string;
  /** Detailed description */
  description: string;
  /** Reward amount in tokens */
  reward: number;
  /** Token type (e.g., $FNDRY) */
  tokenType: string;
  /** Bounty tier */
  tier: BountyTier;
  /** Current status */
  status: BountyStatus;
  /** Domain/category */
  domain: string[];
  /** Creator user ID */
  creatorId: string;
  /** Assignee user ID (if assigned) */
  assigneeId?: string;
  /** GitHub issue URL */
  githubUrl: string;
  /** Acceptance criteria */
  acceptanceCriteria: string[];
  /** Creation timestamp */
  createdAt: string;
  /** Deadline (if any) */
  deadline?: string;
  /** Tags */
  tags?: string[];
}

/**
 * Submission status enumeration
 */
export enum SubmissionStatus {
  /** Submission is pending review */
  PENDING = 'pending',
  /** Submission is under review */
  UNDER_REVIEW = 'under_review',
  /** Submission is approved */
  APPROVED = 'approved',
  /** Submission is rejected */
  REJECTED = 'rejected',
  /** Submission needs changes */
  NEEDS_CHANGES = 'needs_changes'
}

/**
 * Represents a bounty submission
 */
export interface Submission {
  /** Unique identifier */
  id: string;
  /** Bounty ID */
  bountyId: string;
  /** Submitter user ID */
  submitterId: string;
  /** Submission status */
  status: SubmissionStatus;
  /** Pull request URL */
  prUrl: string;
  /** Submission description */
  description: string;
  /** Submission timestamp */
  submittedAt: string;
  /** Review timestamp */
  reviewedAt?: string;
  /** Reviewer comments */
  reviewComments?: string;
  /** Reward transaction hash (if paid) */
  rewardTxHash?: string;
}

/**
 * API response wrapper
 */
export interface ApiResponse<T> {
  /** Whether the request was successful */
  success: boolean;
  /** Response data */
  data?: T;
  /** Error message (if failed) */
  error?: string;
  /** Pagination info (if applicable) */
  pagination?: PaginationInfo;
}

/**
 * Pagination information
 */
export interface PaginationInfo {
  /** Current page */
  page: number;
  /** Items per page */
  limit: number;
  /** Total items */
  total: number;
  /** Total pages */
  totalPages: number;
}

/**
 * Query parameters for listing bounties
 */
export interface BountyListParams {
  /** Filter by status */
  status?: BountyStatus;
  /** Filter by tier */
  tier?: BountyTier;
  /** Filter by domain */
  domain?: string;
  /** Search query */
  search?: string;
  /** Page number */
  page?: number;
  /** Items per page */
  limit?: number;
  /** Sort field */
  sortBy?: 'createdAt' | 'reward' | 'deadline';
  /** Sort order */
  sortOrder?: 'asc' | 'desc';
}

/**
 * Query parameters for listing submissions
 */
export interface SubmissionListParams {
  /** Filter by bounty ID */
  bountyId?: string;
  /** Filter by submitter ID */
  submitterId?: string;
  /** Filter by status */
  status?: SubmissionStatus;
  /** Page number */
  page?: number;
  /** Items per page */
  limit?: number;
}

/**
 * Authentication credentials
 */
export interface AuthCredentials {
  /** Wallet address */
  walletAddress: string;
  /** Signed message (for verification) */
  signedMessage: string;
  /** Nonce for signature */
  nonce: string;
}

/**
 * Authentication tokens
 */
export interface AuthTokens {
  /** Access token */
  accessToken: string;
  /** Refresh token */
  refreshToken: string;
  /** Expiration timestamp */
  expiresAt: number;
}

/**
 * SDK configuration options
 */
export interface SDKConfig {
  /** API base URL */
  baseUrl: string;
  /** API version */
  apiVersion?: string;
  /** Timeout in milliseconds */
  timeout?: number;
  /** Authentication token */
  authToken?: string;
  /** Retry attempts */
  retryAttempts?: number;
}

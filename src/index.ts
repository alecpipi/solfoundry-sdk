/**
 * SolFoundry SDK
 * 
 * A comprehensive TypeScript SDK for SolFoundry - providing programmatic access to
 * bounty management, submission handling, and user authentication.
 * 
 * @packageDocumentation
 * @module solfoundry-sdk
 * @version 1.0.0
 * 
 * @example
 * ```typescript
 * import { SolFoundryClient, BountyStatus, BountyTier } from 'solfoundry-sdk';
 * 
 * // Initialize the client
 * const client = new SolFoundryClient({
 *   baseUrl: 'https://api.solfoundry.io',
 *   apiVersion: 'v1'
 * });
 * 
 * // Authenticate
 * const { data: authData } = await client.auth.login({
 *   walletAddress: '0x...',
 *   signedMessage: '0x...',
 *   nonce: '...'
 * });
 * 
 * client.setAuthToken(authData.accessToken);
 * 
 * // List open bounties
 * const { data: bounties } = await client.bounties.list({
 *   status: BountyStatus.OPEN,
 *   tier: BountyTier.T3
 * });
 * 
 * // Get bounty details
 * const { data: bounty } = await client.bounties.get('bounty-123');
 * 
 * // Create a submission
 * const { data: submission } = await client.submissions.create('bounty-123', {
 *   prUrl: 'https://github.com/.../pull/123',
 *   description: 'Implementation details...'
 * });
 * ```
 */

// Export main client
export { SolFoundryClient } from './client';

// Export types
export * from './types';

// Export resources
export * from './resources';

// Export utilities
export * from './utils';

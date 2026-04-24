/**
 * Basic usage examples for SolFoundry SDK
 */

import { SolFoundryClient, BountyStatus, BountyTier, SubmissionStatus } from '../src';

async function main() {
  // Initialize client
  const client = new SolFoundryClient({
    baseUrl: 'https://api.solfoundry.io',
    apiVersion: 'v1'
  });

  console.log('=== SolFoundry SDK Example ===\n');

  // Example 1: List open bounties
  console.log('1. Listing open bounties...');
  try {
    const { data: bounties, pagination } = await client.bounties.list({
      status: BountyStatus.OPEN,
      limit: 5
    });
    
    console.log(`Found ${bounties?.length || 0} open bounties`);
    bounties?.forEach(bounty => {
      console.log(`  - ${bounty.title} (${bounty.reward} ${bounty.tokenType})`);
    });
  } catch (error) {
    console.error('Error listing bounties:', error);
  }

  // Example 2: Get bounty details
  console.log('\n2. Getting bounty details...');
  try {
    const { data: bounty } = await client.bounties.get('example-bounty-id');
    console.log(`Bounty: ${bounty?.title}`);
    console.log(`Description: ${bounty?.description}`);
    console.log(`Reward: ${bounty?.reward} ${bounty?.tokenType}`);
    console.log(`Status: ${bounty?.status}`);
  } catch (error) {
    console.error('Error getting bounty:', error);
  }

  // Example 3: Authentication flow
  console.log('\n3. Authentication flow...');
  try {
    // Step 1: Get nonce
    const walletAddress = '0xYourWalletAddress';
    const { data: nonceData } = await client.auth.getNonce(walletAddress);
    console.log(`Got nonce: ${nonceData?.nonce}`);

    // Step 2: Sign message (this would be done with your wallet)
    console.log('Sign this message with your wallet to authenticate');

    // Step 3: Login (after signing)
    // const { data: authData } = await client.auth.login({
    //   walletAddress,
    //   signedMessage: '0x...signedMessage',
    //   nonce: nonceData.nonce
    // });
    // client.setAuthToken(authData.accessToken);
  } catch (error) {
    console.error('Authentication error:', error);
  }

  // Example 4: Create submission
  console.log('\n4. Creating submission...');
  try {
    // This requires authentication
    // const { data: submission } = await client.submissions.create('bounty-id', {
    //   prUrl: 'https://github.com/SolFoundry/solfoundry/pull/123',
    //   description: 'Implemented the feature as requested...'
    // });
    // console.log(`Created submission: ${submission?.id}`);
  } catch (error) {
    console.error('Submission error:', error);
  }

  // Example 5: Get user profile
  console.log('\n5. Getting user profile...');
  try {
    // This requires authentication
    // const { data: user } = await client.users.me();
    // console.log(`User: ${user?.username}`);
    // console.log(`Wallet: ${user?.walletAddress}`);
  } catch (error) {
    console.error('User error:', error);
  }

  console.log('\n=== Example Complete ===');
}

// Run examples
main().catch(console.error);

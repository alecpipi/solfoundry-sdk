/**
 * Web3 Wallet Authentication Examples
 */

import { SolFoundryClient } from '../src';

async function web3AuthExample() {
  const client = new SolFoundryClient({
    baseUrl: 'https://api.solfoundry.io',
    apiVersion: 'v1'
  });

  console.log('=== Web3 Authentication Flow ===\n');

  // Step 1: Connect wallet (you would use Phantom, Solflare, etc.)
  const walletAddress = '0x1234567890abcdef...';

  // Step 2: Get authentication nonce
  console.log('1. Getting authentication nonce...');
  const { data: nonceData, error } = await client.auth.getNonce(walletAddress);
  
  if (error) {
    console.error('Failed to get nonce:', error);
    return;
  }

  console.log(`   Nonce: ${nonceData?.nonce}`);
  console.log(`   Expires: ${nonceData?.expiresAt}`);

  // Step 3: Create message to sign
  const messageToSign = `SolFoundry Authentication\nNonce: ${nonceData?.nonce}\nTimestamp: ${Date.now()}`;
  console.log(`\n2. Message to sign:\n   ${messageToSign}`);

  // Step 4: Sign with wallet (this is a placeholder - use actual wallet)
  console.log('\n3. Sign the message with your Web3 wallet...');
  const signedMessage = '0x...signedMessageFromWallet...';

  // Step 5: Authenticate
  console.log('\n4. Authenticating...');
  const { data: authData, error: authError } = await client.auth.login({
    walletAddress,
    signedMessage,
    nonce: nonceData?.nonce || ''
  });

  if (authError) {
    console.error('Authentication failed:', authError);
    return;
  }

  console.log('   Authentication successful!');
  console.log(`   Token expires: ${authData?.expiresAt}`);

  // Step 6: Set token for future requests
  if (authData?.accessToken) {
    client.setAuthToken(authData.accessToken);
    console.log('\n5. Token set - ready for authenticated requests');
  }

  // Step 7: Verify authentication by fetching profile
  console.log('\n6. Fetching user profile...');
  const { data: user } = await client.users.me();
  console.log(`   Welcome, ${user?.username}!`);
}

// Advanced: Automatic token refresh
async function autoRefreshExample() {
  const client = new SolFoundryClient({
    baseUrl: 'https://api.solfoundry.io',
    apiVersion: 'v1'
  });

  // Setup request interceptor to check token expiry
  client['client'].interceptors.request.use(
    async (config) => {
      // Check if token is expired and refresh if needed
      const token = config.headers?.Authorization?.toString().replace('Bearer ', '');
      if (token && isTokenExpired(token)) {
        const { data } = await client.auth.refreshToken();
        if (data?.accessToken) {
          client.setAuthToken(data.accessToken);
        }
      }
      return config;
    },
    (error) => Promise.reject(error)
  );
}

// Helper function to check token expiry
function isTokenExpired(token: string): boolean {
  try {
    const base64 = token.split('.')[1];
    const payload = JSON.parse(Buffer.from(base64, 'base64').toString());
    return payload.exp * 1000 < Date.now();
  } catch {
    return false;
  }
}

// Run examples
web3AuthExample().catch(console.error);

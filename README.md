# SolFoundry SDK

A comprehensive TypeScript SDK for SolFoundry - providing programmatic access to bounty management, submission handling, and user authentication.

## Features

- **Full API Coverage**: Complete coverage for bounties, submissions, and users
- **TypeScript**: Written in TypeScript with full type definitions
- **Authentication**: Wallet-based authentication with JWT tokens
- **Error Handling**: Custom error classes with detailed error information
- **Pagination**: Built-in support for paginated responses
- **Documentation**: Comprehensive JSDoc comments and examples

## Installation

```bash
npm install solfoundry-sdk
```

```bash
yarn add solfoundry-sdk
```

```bash
pnpm add solfoundry-sdk
```

## Quick Start

```typescript
import { SolFoundryClient, BountyStatus, BountyTier } from 'solfoundry-sdk';

// Initialize the client
const client = new SolFoundryClient({
  baseUrl: 'https://api.solfoundry.io',
  apiVersion: 'v1'
});

// Authenticate with wallet
const { data: nonceData } = await client.auth.getNonce('0xYourWalletAddress');

// Sign the nonce with your wallet (implementation depends on your wallet)
const signedMessage = await signMessage(nonceData.nonce);

const { data: authData } = await client.auth.login({
  walletAddress: '0xYourWalletAddress',
  signedMessage: signedMessage,
  nonce: nonceData.nonce
});

// Set the access token
client.setAuthToken(authData.accessToken);

// Now you can use authenticated endpoints
const { data: user } = await client.users.me();
console.log(`Logged in as: ${user.username}`);
```

## Usage Examples

### Listing Bounties

```typescript
// List all open bounties
const { data: bounties } = await client.bounties.list({
  status: BountyStatus.OPEN,
  limit: 20
});

// Search bounties
const { data: searchResults } = await client.bounties.list({
  search: 'TypeScript SDK',
  tier: BountyTier.T3
});

// Get a specific bounty
const { data: bounty } = await client.bounties.get('bounty-123');
console.log(`Reward: ${bounty.reward} ${bounty.tokenType}`);
```

### Creating a Bounty

```typescript
const { data: newBounty } = await client.bounties.create({
  title: 'Implement TypeScript SDK',
  description: 'Build a comprehensive TypeScript SDK...',
  reward: 900000,
  tokenType: '$FNDRY',
  tier: BountyTier.T3,
  domain: ['Backend', 'Documentation'],
  acceptanceCriteria: [
    'Full API coverage',
    'TypeScript type definitions',
    'Comprehensive documentation'
  ],
  githubUrl: 'https://github.com/SolFoundry/solfoundry/issues/863'
});
```

### Working with Submissions

```typescript
// Create a submission
const { data: submission } = await client.submissions.create('bounty-123', {
  prUrl: 'https://github.com/SolFoundry/solfoundry/pull/123',
  description: 'Implemented all acceptance criteria...'
});

// List submissions for a bounty
const { data: submissions } = await client.submissions.listByBounty('bounty-123');

// Review a submission (as a bounty creator)
const { data: reviewed } = await client.submissions.review('submission-123', {
  status: SubmissionStatus.APPROVED,
  comments: 'Great work! Approved for payment.'
});
```

### User Management

```typescript
// Get current user
const { data: user } = await client.users.me();

// Update profile
const { data: updated } = await client.users.updateProfile({
  displayName: 'New Name',
  bio: 'Full-stack developer passionate about Solana',
  skills: ['TypeScript', 'Rust', 'Solana']
});

// Get user stats
const { data: stats } = await client.users.getStats();
console.log(`Total earnings: ${stats.totalEarnings}`);
```

## Error Handling

The SDK provides custom error handling:

```typescript
import { SolFoundryError } from 'solfoundry-sdk';

try {
  const { data } = await client.bounties.get('invalid-id');
} catch (error) {
  if (error instanceof SolFoundryError) {
    if (error.isNotFoundError()) {
      console.log('Bounty not found');
    } else if (error.isAuthError()) {
      console.log('Authentication required');
    } else if (error.isRateLimitError()) {
      console.log('Rate limit exceeded, please try again later');
    }
  }
}
```

## Configuration Options

```typescript
const client = new SolFoundryClient({
  baseUrl: 'https://api.solfoundry.io',  // Required
  apiVersion: 'v1',                       // Optional, defaults to 'v1'
  timeout: 30000,                         // Optional, defaults to 30000ms
  retryAttempts: 3,                       // Optional, defaults to 3
  authToken: 'your-token'                 // Optional, can be set later
});
```

## API Reference

### Client

- `SolFoundryClient` - Main client class

### Resources

- `client.bounties` - Bounty operations
- `client.submissions` - Submission operations
- `client.users` - User operations
- `client.auth` - Authentication operations

### Types

All types are exported from the main package:

- `User`, `UserProfile`, `SocialLinks`
- `Bounty`, `BountyStatus`, `BountyTier`
- `Submission`, `SubmissionStatus`
- `AuthCredentials`, `AuthTokens`
- `ApiResponse`, `PaginationInfo`

## Development

### Building

```bash
npm run build
```

### Testing

```bash
npm test
```

```bash
npm run test:watch
```

### Documentation

```bash
npm run docs
```

## Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

## License

MIT License - see [LICENSE](LICENSE) file for details.

## Support

For support, please open an issue on [GitHub](https://github.com/SolFoundry/solfoundry/issues) or join our [Discord](https://discord.gg/solfoundry).

## Links

- [SolFoundry Platform](https://solfoundry.io)
- [GitHub Repository](https://github.com/SolFoundry/solfoundry)
- [Documentation](https://docs.solfoundry.io)
- [Discord Community](https://discord.gg/solfoundry)

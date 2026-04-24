# Changelog

All notable changes to the SolFoundry SDK will be documented in this file.

## [1.0.0] - 2025-01-24

### Added
- Initial release of SolFoundry SDK
- Full TypeScript support with comprehensive type definitions
- HTTP client with configurable base URL and API version
- Resource-based API architecture:
  - Bounties: list, get, create, update, delete operations
  - Submissions: create, get, list, update, delete operations
  - Users: get, me, update, listBounties operations
  - Auth: getNonce, login, refreshToken, logout operations
- Web3 wallet authentication support
- Automatic error handling with custom SolFoundryError class
- Comprehensive test suite using Jest
- Full API documentation in README
- Usage examples for common scenarios
- MIT License

### Features
- Type-safe API responses with generics
- Pagination support for list endpoints
- Request/response interceptors
- Configurable timeout and retry logic
- Built-in error codes and messages

## [Unreleased]

### Planned
- Webhook support for real-time updates
- Batch request support
- Rate limiting information in responses
- CLI tool for command-line operations


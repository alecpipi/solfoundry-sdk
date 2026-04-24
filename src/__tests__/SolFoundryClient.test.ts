/**
 * Tests for SolFoundryClient
 */

import { SolFoundryClient } from '../client/SolFoundryClient';
import { SolFoundryError } from '../utils/errors';

describe('SolFoundryClient', () => {
  const mockConfig = {
    baseUrl: 'https://api.solfoundry.io',
    apiVersion: 'v1',
    timeout: 30000
  };

  describe('constructor', () => {
    it('should create a client with default configuration', () => {
      const client = new SolFoundryClient({ baseUrl: 'https://api.solfoundry.io' });
      
      expect(client).toBeDefined();
      const config = client.getConfig();
      expect(config.baseUrl).toBe('https://api.solfoundry.io');
      expect(config.apiVersion).toBe('v1');
      expect(config.timeout).toBe(30000);
    });

    it('should create a client with custom configuration', () => {
      const client = new SolFoundryClient({
        baseUrl: 'https://custom.api.com',
        apiVersion: 'v2',
        timeout: 50000
      });

      const config = client.getConfig();
      expect(config.baseUrl).toBe('https://custom.api.com');
      expect(config.apiVersion).toBe('v2');
      expect(config.timeout).toBe(50000);
    });
  });

  describe('setAuthToken', () => {
    it('should set authentication token', () => {
      const client = new SolFoundryClient(mockConfig);
      const token = 'test-token-123';
      
      client.setAuthToken(token);
      
      const config = client.getConfig();
      expect(config.authToken).toBe(token);
    });
  });

  describe('clearAuthToken', () => {
    it('should clear authentication token', () => {
      const client = new SolFoundryClient(mockConfig);
      client.setAuthToken('test-token');
      
      client.clearAuthToken();
      
      const config = client.getConfig();
      expect(config.authToken).toBeUndefined();
    });
  });

  describe('resources', () => {
    it('should have bounty resource', () => {
      const client = new SolFoundryClient(mockConfig);
      expect(client.bounties).toBeDefined();
    });

    it('should have submission resource', () => {
      const client = new SolFoundryClient(mockConfig);
      expect(client.submissions).toBeDefined();
    });

    it('should have user resource', () => {
      const client = new SolFoundryClient(mockConfig);
      expect(client.users).toBeDefined();
    });

    it('should have auth resource', () => {
      const client = new SolFoundryClient(mockConfig);
      expect(client.auth).toBeDefined();
    });
  });
});

describe('SolFoundryError', () => {
  describe('error type checks', () => {
    it('should identify auth errors', () => {
      const error = new SolFoundryError('Unauthorized', 401);
      expect(error.isAuthError()).toBe(true);
      expect(error.isNotFoundError()).toBe(false);
    });

    it('should identify not found errors', () => {
      const error = new SolFoundryError('Not Found', 404);
      expect(error.isNotFoundError()).toBe(true);
      expect(error.isAuthError()).toBe(false);
    });

    it('should identify validation errors', () => {
      const error = new SolFoundryError('Validation Failed', 422);
      expect(error.isValidationError()).toBe(true);
    });

    it('should identify rate limit errors', () => {
      const error = new SolFoundryError('Rate Limited', 429);
      expect(error.isRateLimitError()).toBe(true);
    });

    it('should identify server errors', () => {
      const error = new SolFoundryError('Server Error', 500);
      expect(error.isServerError()).toBe(true);
    });

    it('should not identify client errors as server errors', () => {
      const error = new SolFoundryError('Bad Request', 400);
      expect(error.isServerError()).toBe(false);
    });
  });
});

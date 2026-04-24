/**
 * Tests for BountyResource
 */

import { BountyResource } from '../resources/BountyResource';
import { SolFoundryClient } from '../client/SolFoundryClient';
import { BountyStatus, BountyTier } from '../types';

// Mock the client
jest.mock('../client/SolFoundryClient');

describe('BountyResource', () => {
  let mockClient: jest.Mocked<SolFoundryClient>;
  let bountyResource: BountyResource;

  beforeEach(() => {
    mockClient = new SolFoundryClient({
      baseUrl: 'https://api.solfoundry.io'
    }) as jest.Mocked<SolFoundryClient>;
    
    bountyResource = new BountyResource(mockClient);
  });

  describe('list', () => {
    it('should list bounties without params', async () => {
      const mockResponse = {
        success: true,
        data: [
          { id: '1', title: 'Bounty 1' },
          { id: '2', title: 'Bounty 2' }
        ]
      };
      
      mockClient.get = jest.fn().mockResolvedValue(mockResponse);
      
      const result = await bountyResource.list();
      
      expect(mockClient.get).toHaveBeenCalledWith('/bounties');
      expect(result).toEqual(mockResponse);
    });

    it('should list bounties with filters', async () => {
      const mockResponse = {
        success: true,
        data: [{ id: '1', title: 'Bounty 1', status: BountyStatus.OPEN }]
      };
      
      mockClient.get = jest.fn().mockResolvedValue(mockResponse);
      
      const result = await bountyResource.list({
        status: BountyStatus.OPEN,
        tier: BountyTier.T3,
        limit: 10
      });
      
      expect(mockClient.get).toHaveBeenCalledWith(
        expect.stringContaining('/bounties?')
      );
      expect(result).toEqual(mockResponse);
    });
  });

  describe('get', () => {
    it('should get a single bounty by ID', async () => {
      const mockResponse = {
        success: true,
        data: { id: 'bounty-123', title: 'Test Bounty' }
      };
      
      mockClient.get = jest.fn().mockResolvedValue(mockResponse);
      
      const result = await bountyResource.get('bounty-123');
      
      expect(mockClient.get).toHaveBeenCalledWith('/bounties/bounty-123');
      expect(result).toEqual(mockResponse);
    });
  });

  describe('create', () => {
    it('should create a new bounty', async () => {
      const bountyData = {
        title: 'New Bounty',
        description: 'Description',
        reward: 100000
      };
      
      const mockResponse = {
        success: true,
        data: { id: 'new-bounty', ...bountyData }
      };
      
      mockClient.post = jest.fn().mockResolvedValue(mockResponse);
      
      const result = await bountyResource.create(bountyData);
      
      expect(mockClient.post).toHaveBeenCalledWith('/bounties', bountyData);
      expect(result).toEqual(mockResponse);
    });
  });

  describe('claim', () => {
    it('should claim a bounty', async () => {
      const mockResponse = {
        success: true,
        data: { id: 'bounty-123', status: BountyStatus.IN_PROGRESS }
      };
      
      mockClient.post = jest.fn().mockResolvedValue(mockResponse);
      
      const result = await bountyResource.claim('bounty-123');
      
      expect(mockClient.post).toHaveBeenCalledWith('/bounties/bounty-123/claim');
      expect(result).toEqual(mockResponse);
    });
  });
});

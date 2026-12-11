
import { BookingsService } from './bookings.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

describe('BookingsService', () => {
  const mockPrismaService = {
    space: {
      findUnique: vi.fn(),
    },
    booking: {
      findFirst: vi.fn(),
      create: vi.fn(),
      findMany: vi.fn(),
    },
  };

  const service = new BookingsService(
    mockPrismaService as unknown as PrismaService,
  );

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

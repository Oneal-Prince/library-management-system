
import { BookingsController } from './bookings.controller.js';
import { BookingsService } from './bookings.service.js';

describe('BookingsController', () => {
  const mockBookingsService = {
    create: vi.fn(),
    findAll: vi.fn(),
  };

  const controller = new BookingsController(
    mockBookingsService as unknown as BookingsService,
  );

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

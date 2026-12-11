
import { calculateFine } from './fine-calculator.js';

describe('calculateFine', () => {
  it('should return 0 when a book is returned on time', () => {
    const dueDate = new Date('2026-12-10T00:00:00');
    const returnDate = new Date('2026-12-10T00:00:00');

    const fine = calculateFine(dueDate, returnDate, 500);

    expect(fine).toBe(0);
  });

  it('should calculate a fine when a book is returned late', () => {
    const dueDate = new Date('2026-12-10T00:00:00');
    const returnDate = new Date('2026-12-13T00:00:00');

    const fine = calculateFine(dueDate, returnDate, 500);

    expect(fine).toBe(1500);
  });
});

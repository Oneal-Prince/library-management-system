
import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  // CREATE A BOOKING
  async create(userId: number, dto: CreateBookingDto) {
    // Validate that the end time is later than the start time
    if (dto.endTime <= dto.startTime) {
      throw new BadRequestException(
        'End time must be later than start time',
      );
    }

    // Validate that the booking date is not in the past
    const bookingDate = new Date(`${dto.date}T00:00:00`);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (Number.isNaN(bookingDate.getTime()) || bookingDate < today) {
      throw new BadRequestException(
        'Booking date cannot be in the past',
      );
    }

    return this.prisma.spaceBooking.create({
      data: {
        space: dto.space,
        date: bookingDate,
        startTime: dto.startTime,
        endTime: dto.endTime,
        userId,
      },
    });
  }

  // GET BOOKINGS FOR THE LOGGED-IN USER
  async findAll(userId: number) {
    return this.prisma.spaceBooking.findMany({
      where: { userId },
      orderBy: {
        date: 'asc',
      },
    });
  }
}

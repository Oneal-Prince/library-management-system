
import {
  Injectable,
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { BookingStatus } from '@prisma/client';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  // CREATE A BOOKING
  async create(userId: number, dto: CreateBookingDto) {
    // Validate booking time
    if (dto.endTime <= dto.startTime) {
      throw new BadRequestException(
        'End time must be later than start time',
      );
    }

    // Validate booking date
    const bookingDate = new Date(`${dto.date}T00:00:00`);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (
      Number.isNaN(bookingDate.getTime()) ||
      bookingDate < today
    ) {
      throw new BadRequestException(
        'Booking date cannot be in the past',
      );
    }

    // Check whether the space exists
    const space = await this.prisma.space.findUnique({
      where: { id: dto.spaceId },
    });

    if (!space) {
      throw new NotFoundException('Space not found');
    }

    // Check for overlapping bookings
    const conflictingBooking =
      await this.prisma.booking.findFirst({
        where: {
          spaceId: dto.spaceId,
          date: bookingDate,
          status: {
            in: [
              BookingStatus.PENDING,
              BookingStatus.CONFIRMED,
            ],
          },
          startTime: {
            lt: dto.endTime,
          },
          endTime: {
            gt: dto.startTime,
          },
        },
      });

    if (conflictingBooking) {
      throw new ConflictException(
        'This space is already booked for the selected time',
      );
    }

    // Create the booking
    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: dto.spaceId,
        date: bookingDate,
        startTime: dto.startTime,
        endTime: dto.endTime,
      },
      include: {
        space: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  // GET BOOKINGS FOR THE LOGGED-IN USER
  async findAll(userId: number) {
    return this.prisma.booking.findMany({
      where: { userId },
      include: {
        space: true,
      },
      orderBy: {
        date: 'asc',
      },
    });
  }
  // GET ALL BOOKINGS (LIBRARIAN)
async findAllBookings() {
  return this.prisma.booking.findMany({
    include: {
      space: true,
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
    orderBy: {
      date: 'asc',
    },
  });
}
}
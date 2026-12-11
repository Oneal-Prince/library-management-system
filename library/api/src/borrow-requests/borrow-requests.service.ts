
import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js';
import { BorrowStatus } from '@prisma/client';
import { calculateFine } from './fine-calculator.js';

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  // CREATE A BORROW REQUEST
  async create(userId: number, dto: CreateBorrowRequestDto) {
    const books = await this.prisma.book.findMany({
      where: {
        id: {
          in: dto.bookIds,
        },
      },
    });

    if (books.length !== dto.bookIds.length) {
      throw new NotFoundException(
        'One or more requested books were not found',
      );
    }

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        books: {
          connect: dto.bookIds.map((id) => ({ id })),
        },
      },
      include: {
        books: true,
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

  // GET ALL BORROW REQUESTS
  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        books: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // UPDATE REQUEST STATUS
  async updateStatus(
    id: number,
    status: BorrowStatus,
    dueDate?: Date,
    returnedAt?: Date,
  ) {
    const borrowRequest =
      await this.prisma.borrowRequest.findUnique({
        where: { id },
      });

    if (!borrowRequest) {
      throw new NotFoundException('Borrow request not found');
    }

    const effectiveDueDate = dueDate ?? borrowRequest.dueDate;

    let fineAmount = borrowRequest.fineAmount;
    let actualReturnDate: Date | undefined;

    if (status === BorrowStatus.RETURNED) {
      if (!effectiveDueDate) {
        throw new BadRequestException(
          'A due date must be set before returning the books',
        );
      }

      actualReturnDate = returnedAt ?? new Date();

      // Fine rate: 500 RWF per late day
      fineAmount = calculateFine(
        effectiveDueDate,
        actualReturnDate,
        500,
      );
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status,
        ...(dueDate && { dueDate }),
        ...(actualReturnDate && {
          returnedAt: actualReturnDate,
        }),
        fineAmount,
      },
      include: {
        books: true,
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
}

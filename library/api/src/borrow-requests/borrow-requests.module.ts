
import { Module } from '@nestjs/common';

import { BorrowRequestsController } from './borrow-requests.controller.js';
import { BorrowRequestsService } from './borrow-requests.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [AuthModule],
  controllers: [BorrowRequestsController],
  providers: [BorrowRequestsService, PrismaService],
  exports: [BorrowRequestsService],
})
export class BorrowRequestsModule {}

-- CreateTable
CREATE TABLE "SpaceBooking" (
    "id" SERIAL NOT NULL,
    "space" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "startTime" TEXT NOT NULL,
    "endTime" TEXT NOT NULL,
    "userId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SpaceBooking_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "SpaceBooking" ADD CONSTRAINT "SpaceBooking_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

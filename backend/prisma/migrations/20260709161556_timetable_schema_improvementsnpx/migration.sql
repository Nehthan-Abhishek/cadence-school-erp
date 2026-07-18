/*
  Warnings:

  - You are about to drop the `_StudentToTimetableEntry` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[schoolId,code]` on the table `Building` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[schoolId,code]` on the table `Room` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[buildingId,roomNumber]` on the table `Room` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[schoolId,code]` on the table `Timetable` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[schoolId,academicYearId,name]` on the table `Timetable` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `updatedAt` to the `Period` table without a default value. This is not possible if the table is not empty.
  - Added the required column `schoolId` to the `TimetableEntry` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `TimetableEntry` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `WorkingDay` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."_StudentToTimetableEntry" DROP CONSTRAINT "_StudentToTimetableEntry_A_fkey";

-- DropForeignKey
ALTER TABLE "public"."_StudentToTimetableEntry" DROP CONSTRAINT "_StudentToTimetableEntry_B_fkey";

-- DropIndex
DROP INDEX "public"."Building_code_key";

-- DropIndex
DROP INDEX "public"."Room_code_key";

-- DropIndex
DROP INDEX "public"."Timetable_code_key";

-- AlterTable
ALTER TABLE "public"."Period" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "createdBy" TEXT,
ADD COLUMN     "deletedAt" TIMESTAMP(3),
ADD COLUMN     "isDeleted" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "updatedBy" TEXT;

-- AlterTable
ALTER TABLE "public"."TimetableEntry" ADD COLUMN     "createdBy" TEXT,
ADD COLUMN     "deletedAt" TIMESTAMP(3),
ADD COLUMN     "isDeleted" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "schoolId" TEXT NOT NULL,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "updatedBy" TEXT;

-- AlterTable
ALTER TABLE "public"."WorkingDay" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "createdBy" TEXT,
ADD COLUMN     "deletedAt" TIMESTAMP(3),
ADD COLUMN     "isDeleted" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "updatedBy" TEXT;

-- DropTable
DROP TABLE "public"."_StudentToTimetableEntry";

-- CreateIndex
CREATE UNIQUE INDEX "Building_schoolId_code_key" ON "public"."Building"("schoolId", "code");

-- CreateIndex
CREATE UNIQUE INDEX "Room_schoolId_code_key" ON "public"."Room"("schoolId", "code");

-- CreateIndex
CREATE UNIQUE INDEX "Room_buildingId_roomNumber_key" ON "public"."Room"("buildingId", "roomNumber");

-- CreateIndex
CREATE UNIQUE INDEX "Timetable_schoolId_code_key" ON "public"."Timetable"("schoolId", "code");

-- CreateIndex
CREATE UNIQUE INDEX "Timetable_schoolId_academicYearId_name_key" ON "public"."Timetable"("schoolId", "academicYearId", "name");

-- AddForeignKey
ALTER TABLE "public"."WorkingDay" ADD CONSTRAINT "WorkingDay_schoolId_fkey" FOREIGN KEY ("schoolId") REFERENCES "public"."School"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Period" ADD CONSTRAINT "Period_schoolId_fkey" FOREIGN KEY ("schoolId") REFERENCES "public"."School"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."TimetableEntry" ADD CONSTRAINT "TimetableEntry_schoolId_fkey" FOREIGN KEY ("schoolId") REFERENCES "public"."School"("id") ON DELETE CASCADE ON UPDATE CASCADE;

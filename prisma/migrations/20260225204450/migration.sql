/*
  Warnings:

  - You are about to drop the column `refresToken` on the `users` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "users" DROP COLUMN "refresToken",
ADD COLUMN     "refreshToken" TEXT;

/*
  Warnings:

  - You are about to drop the column `SolWalletId` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `inrWalletId` on the `User` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[username]` on the table `User` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "SolWalletId",
DROP COLUMN "inrWalletId";

-- CreateIndex
CREATE UNIQUE INDEX "User_username_key" ON "User"("username");

/*
  Warnings:

  - A unique constraint covering the columns `[spaceId,userId]` on the table `SpaceMember` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "SpaceMember_spaceId_userId_key" ON "SpaceMember"("spaceId", "userId");

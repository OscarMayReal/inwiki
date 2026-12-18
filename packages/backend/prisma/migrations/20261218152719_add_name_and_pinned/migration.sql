/*
  Warnings:

  - Added the required column `name` to the `Space` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Space" ADD COLUMN     "name" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "SpaceMember" ADD COLUMN     "pinned" BOOLEAN NOT NULL DEFAULT false;

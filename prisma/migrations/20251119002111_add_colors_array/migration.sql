/*
  Warnings:

  - The primary key for the `Palette` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `updatedAt` on the `Palette` table. All the data in the column will be lost.
  - The `id` column on the `Palette` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `colors` column on the `Palette` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Made the column `name` on table `Palette` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Palette" DROP CONSTRAINT "Palette_pkey",
DROP COLUMN "updatedAt",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ALTER COLUMN "name" SET NOT NULL,
DROP COLUMN "colors",
ADD COLUMN     "colors" TEXT[],
ADD CONSTRAINT "Palette_pkey" PRIMARY KEY ("id");

/*
  Warnings:

  - You are about to drop the `HeroBuild` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "HeroBuild" DROP CONSTRAINT "HeroBuild_heroId_fkey";

-- DropForeignKey
ALTER TABLE "HeroBuild" DROP CONSTRAINT "HeroBuild_summonerSkillId_fkey";

-- DropForeignKey
ALTER TABLE "hero_build_items" DROP CONSTRAINT "hero_build_items_buildId_fkey";

-- DropTable
DROP TABLE "HeroBuild";

-- CreateTable
CREATE TABLE "hero_builds" (
    "id" TEXT NOT NULL,
    "heroId" TEXT NOT NULL,
    "frequency" DOUBLE PRECISION NOT NULL,
    "summonerSkillId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "hero_builds_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "hero_builds" ADD CONSTRAINT "hero_builds_heroId_fkey" FOREIGN KEY ("heroId") REFERENCES "heroes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hero_builds" ADD CONSTRAINT "hero_builds_summonerSkillId_fkey" FOREIGN KEY ("summonerSkillId") REFERENCES "summoner_skills"("externalId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hero_build_items" ADD CONSTRAINT "hero_build_items_buildId_fkey" FOREIGN KEY ("buildId") REFERENCES "hero_builds"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

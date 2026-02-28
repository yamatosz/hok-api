-- AlterTable
ALTER TABLE "heroes" ADD COLUMN     "longImageUrl" TEXT;

-- CreateTable
CREATE TABLE "hero_positions" (
    "id" TEXT NOT NULL,
    "heroId" TEXT NOT NULL,
    "position" INTEGER NOT NULL,
    "aliases" TEXT[],
    "pickRate" DOUBLE PRECISION NOT NULL,
    "winRate" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "hero_positions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HeroBuild" (
    "id" TEXT NOT NULL,
    "heroId" TEXT NOT NULL,
    "frequency" DOUBLE PRECISION NOT NULL,
    "summonerSkillId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "HeroBuild_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "hero_build_items" (
    "id" TEXT NOT NULL,
    "buildId" TEXT NOT NULL,
    "equipmentId" INTEGER NOT NULL,
    "slot" INTEGER NOT NULL,

    CONSTRAINT "hero_build_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "equipments" (
    "id" TEXT NOT NULL,
    "externalId" INTEGER NOT NULL,
    "nameZh" TEXT NOT NULL,
    "namePt" TEXT,
    "iconUrl" TEXT NOT NULL,

    CONSTRAINT "equipments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "summoner_skills" (
    "id" TEXT NOT NULL,
    "externalId" INTEGER NOT NULL,
    "nameZh" TEXT NOT NULL,
    "namePt" TEXT,
    "iconUrl" TEXT NOT NULL,

    CONSTRAINT "summoner_skills_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "hero_positions_heroId_position_key" ON "hero_positions"("heroId", "position");

-- CreateIndex
CREATE UNIQUE INDEX "equipments_externalId_key" ON "equipments"("externalId");

-- CreateIndex
CREATE UNIQUE INDEX "summoner_skills_externalId_key" ON "summoner_skills"("externalId");

-- AddForeignKey
ALTER TABLE "hero_positions" ADD CONSTRAINT "hero_positions_heroId_fkey" FOREIGN KEY ("heroId") REFERENCES "heroes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HeroBuild" ADD CONSTRAINT "HeroBuild_heroId_fkey" FOREIGN KEY ("heroId") REFERENCES "heroes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HeroBuild" ADD CONSTRAINT "HeroBuild_summonerSkillId_fkey" FOREIGN KEY ("summonerSkillId") REFERENCES "summoner_skills"("externalId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hero_build_items" ADD CONSTRAINT "hero_build_items_buildId_fkey" FOREIGN KEY ("buildId") REFERENCES "HeroBuild"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hero_build_items" ADD CONSTRAINT "hero_build_items_equipmentId_fkey" FOREIGN KEY ("equipmentId") REFERENCES "equipments"("externalId") ON DELETE RESTRICT ON UPDATE CASCADE;

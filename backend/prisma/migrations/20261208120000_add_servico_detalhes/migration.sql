-- AlterTable
ALTER TABLE "servicos" ADD COLUMN IF NOT EXISTS "detalhes" JSONB;

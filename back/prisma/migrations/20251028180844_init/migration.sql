-- CreateTable
CREATE TABLE "Todo" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "is_done" BOOLEAN NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Todo_pkey" PRIMARY KEY ("id")
);

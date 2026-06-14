// prisma/seed.ts
import { PrismaClient } from "@prisma/client";
import fs from "fs";

const prisma = new PrismaClient();

async function main() {
  const raw = fs.readFileSync("prisma_ready_tasks.json", "utf-8");
  const tasks = JSON.parse(raw);

  for (const task of tasks) {
    await prisma.task.create({ data: task });
  }

  console.log("✅ Бүх таск импорт хийлээ.");
}

main().catch(console.error);

// transformTasks.ts
import fs from "fs";

const raw = fs.readFileSync("src/utils/test.tasks.json", "utf-8");
const oldTasks = JSON.parse(raw);

const transformed = oldTasks.map((task: any) => {
  return {
    _id: { $oid: task._id?.$oid }, // Prisma-д @map("_id") гэж заасан тул энэ хэлбэр чухал
    datetime: { $date: task.date?.$date },
    customer: task.customer,
    arrived: task.arrived || undefined,
    payment: task.payment || undefined,
    note: task.note || undefined,
    createdAt: { $date: task.createdAt?.$date },
    updatedAt: { $date: task.updatedAt?.$date },
    employeeId: task.employee
      ? { $oid: task.employee?.$oid }
      : task.employeeId
      ? { $oid: task.employeeId?.$oid || task.employeeId }
      : undefined,
  };
});

fs.writeFileSync("prisma_ready_tasks.json", JSON.stringify(transformed, null, 2));
console.log("✅ Хуучин өгөгдөл Prisma-д тохирсон хэлбэрт шилжлээ.");

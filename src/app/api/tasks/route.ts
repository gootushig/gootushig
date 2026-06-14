// app/api/employees/route.ts
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { datetime: "asc" },
    });

    return NextResponse.json(tasks);
  } catch (error) {
    console.error("❌ Бүртгэлийг татах үед алдаа:", error);
    return new NextResponse("Алдаа гарлаа", { status: 500 });
  }
}

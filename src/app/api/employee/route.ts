// app/api/employees/route.ts
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const employees = await prisma.employee.findMany({
      orderBy: { name: "asc" },
    });

    return NextResponse.json(employees);
  } catch (error) {
    console.error("❌ Ажилчид татах үед алдаа:", error);
    return new NextResponse("Алдаа гарлаа", { status: 500 });
  }
}

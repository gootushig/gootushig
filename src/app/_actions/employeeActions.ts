// app/actions/taskActions.ts
"use server";

import { prisma } from "@/lib/prisma"; // prisma client path зөв болгоорой
import { z } from "zod";

const EmployeeSchema = z.object({
  name: z.string().min(1),
});

export type EmployeeFormInput = z.infer<typeof EmployeeSchema>;

//Ажилтан нэмэх
export async function createEmployee(formData: EmployeeFormInput) {
  const validated = EmployeeSchema.safeParse(formData);

  if (!validated.success) {
    throw new Error("Формын өгөгдөл буруу байна.");
  }

  const { name } = validated.data;

  const task = await prisma.employee.create({
    data: {
      name,
    },
  });

  return task;
}

//Бүх ажилтанг татах
export async function getAllEmployees() {
  try {
    const employees = await prisma.employee.findMany({
      orderBy: { name: "asc" },
    });

    return employees;
  } catch (error) {
    console.error("Ажилчдыг татах үед алдаа:", error);
    throw new Error("Ажилчдын жагсаалт татаж чадсангүй");
  }
}
// Ажилтан устгах
export async function deleteEmployee(id: string) {
  try {
    const deleted = await prisma.employee.delete({
      where: { id },
    });
    return deleted;
  } catch (error) {
    console.error("Ажилтан устгах үед алдаа:", error);
    throw new Error("Ажилтан устгах боломжгүй байна");
  }
}

// Ажилтны мэдээллийг шинэчлэх
export async function updateEmployee(id: string, updatedData: Partial<EmployeeFormInput>) {
  const validated = EmployeeSchema.partial().safeParse(updatedData);

  if (!validated.success) {
    throw new Error("Шинэчилсэн өгөгдөл буруу байна.");
  }

  try {
    const updatedEmployee = await prisma.employee.update({
      where: { id },
      data: validated.data,
    });

    return updatedEmployee;
  } catch (error) {
    console.error("Ажилтны мэдээлэл шинэчлэх үед алдаа:", error);
    throw new Error("Ажилтны мэдээлэл шинэчлэх боломжгүй байна");
  }
}
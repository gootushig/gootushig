"use server";

import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { Task, TasksResponse } from "../config/types";
import { Prisma } from "@prisma/client";
import { fromZonedTime } from "date-fns-tz";
import { APP_TIMEZONE } from "@/lib/app-timezone";

function parseDateTimeInAppZone(date: string, time: string): Date {
  const [y, mo, d] = date.split("-").map(Number);
  const [h, mi] = time.split(":").map(Number);
  return fromZonedTime(new Date(y, mo - 1, d, h, mi ?? 0, 0, 0), APP_TIMEZONE);
}

function boundsForAppZoneDay(selectedDay: string): { start: Date; end: Date } {
  const [y, mo, d] = selectedDay.split("-").map(Number);
  return {
    start: fromZonedTime(new Date(y, mo - 1, d, 0, 0, 0, 0), APP_TIMEZONE),
    end: fromZonedTime(new Date(y, mo - 1, d, 23, 59, 59, 999), APP_TIMEZONE),
  };
}

function taskSearchWhere(
  searchTerm: string,
  startDate?: string,
  endDate?: string
): Prisma.TaskWhereInput {
  const where: Prisma.TaskWhereInput = {};
  const q = searchTerm.trim();
  if (q.length > 0) {
    where.customer = { contains: q, mode: "insensitive" };
  }
  if (startDate && endDate) {
    where.datetime = {
      gte: boundsForAppZoneDay(startDate).start,
      lte: boundsForAppZoneDay(endDate).end,
    };
  }
  return where;
}

const TaskSchema = z.object({
  date: z.string().min(1),
  time: z.string().min(1),
  customer: z.string().min(1),
  arrived: z.enum(["yes", "no", "not"]).optional(),
  payment: z.string().optional(),
  note: z.string().optional(),
  employeeId: z.string().min(1),
});

export type TaskFormInput = z.infer<typeof TaskSchema>;

export async function createTask(formData: TaskFormInput) {
  const validated = TaskSchema.safeParse(formData);
  if (!validated.success) {
    throw new Error("Формын өгөгдөл буруу байна.");
  }

  const { date, time, customer, arrived, payment, note, employeeId } =
    validated.data;
  const datetime = parseDateTimeInAppZone(date, time);

  const task = await prisma.task.create({
    data: {
      customer,
      arrived,
      payment,
      note,
      datetime,
      employee: { connect: { id: employeeId } },
    },
  });

  return task;
}

export async function getAllTasks(
  employeeId?: string,
  selectedDay?: string,
  page: number = 1,
  itemsPerPage: number = 10
): Promise<TasksResponse> {
  try {
    const skip = (page - 1) * itemsPerPage;
    const whereClause: Prisma.TaskWhereInput = {};

    if (employeeId) {
      whereClause.employeeId = employeeId;
    }

    if (selectedDay) {
      const { start, end } = boundsForAppZoneDay(selectedDay);
      whereClause.datetime = { gte: start, lte: end };
    }

    const totalCount = await prisma.task.count({ where: whereClause });

    const tasks = await prisma.task.findMany({
      where: whereClause,
      orderBy: { datetime: "asc" },
      skip,
      take: itemsPerPage,
    });

    return {
      tasks,
      totalCount,
      totalPages: Math.ceil(totalCount / itemsPerPage),
    };
  } catch (error) {
    console.error("Бүртгэлүүдийг татах үед алдаа:", error);
    throw new Error("Бүртгэлийн жагсаалт татаж чадсангүй");
  }
}

export type TaskUpdateInput = z.infer<typeof TaskSchema>;
export async function updateTask(taskId: string, data: TaskUpdateInput) {
  const validated = TaskSchema.safeParse(data);
  if (!validated.success) {
    throw new Error("Өгөгдөл буруу байна.");
  }

  const { date, time, customer, arrived, payment, note, employeeId } =
    validated.data;

  const datetime = parseDateTimeInAppZone(date, time);

  return await prisma.task.update({
    where: { id: taskId },
    data: {
      datetime,
      customer,
      arrived,
      payment,
      note,
      employee: { connect: { id: employeeId } },
    },
  });
}

export async function deleteTask(taskId: string) {
  try {
    await prisma.task.delete({
      where: { id: taskId },
    });
    return { success: true, message: "Цаг амжилттай устгагдлаа" };
  } catch (error) {
    console.error("Цаг устгах үед алдаа:", error);
    throw new Error("Цаг устгаж чадсангүй");
  }
}

export async function getAllTasksForSearch(
  currentPage: number,
  itemsPerPage: number,
  searchTerm?: string,
  startDate?: string,
  endDate?: string
) {
  try {
    const where = taskSearchWhere(searchTerm || "", startDate, endDate);
    const skip = (currentPage - 1) * itemsPerPage;

    const [totalCount, tasks] = await Promise.all([
      prisma.task.count({ where }),
      prisma.task.findMany({
        where,
        orderBy: { datetime: "asc" },
        skip,
        take: itemsPerPage,
      }),
    ]);

    const totalPages = Math.max(1, Math.ceil(totalCount / itemsPerPage));

    return {
      tasks,
      totalPages,
    };
  } catch (error) {
    console.error("getAllTasksForSearch алдаа:", error);
    throw error;
  }
}

/** Бүх таарах мөрүүд (export хийгдсэн тул боломжтой скрипт/админд ашиглахад). */
export async function searchTasksByCustomer(
  customer: string,
  startDate?: string,
  endDate?: string
): Promise<Task[]> {
  try {
    const where = taskSearchWhere(customer, startDate, endDate);
    return await prisma.task.findMany({
      where,
      orderBy: { datetime: "asc" },
    });
  } catch (error) {
    console.error("Хайлт хийхэд алдаа:", error);
    throw new Error("Үйлчлүүлэгчээр хайхад алдаа гарлаа");
  }
}

import { PrismaClient } from "@prisma/client";

const globalForPrisma = global as unknown as { prisma: PrismaClient };

function makeClient() {
	return new PrismaClient({
		log:
			process.env.NODE_ENV === "development"
				? ["warn", "error"]
				: ["error"],
	});
}

export const prisma = globalForPrisma.prisma || makeClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

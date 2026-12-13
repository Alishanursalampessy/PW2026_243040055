"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { prisma } from "../lib/prisma";

function parseId(value: FormDataEntryValue | null): number | null {
  if (typeof value !== "string" || value.trim() === "") return null;

  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// 4. DELETE: hapus tugas berdasarkan ID
export async function deleteTask(formData: FormData) {
  const id = parseId(formData.get("id"));
  if (!id) return;

  try {
    await prisma.task.delete({ where: { id } });
    revalidatePath("/");
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      return;
    }
    throw error;
  }
}

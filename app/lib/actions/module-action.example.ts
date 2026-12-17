/**
 * TEMPLATE SERVER ACTION — Standar mutasi CRUD di app/lib/actions/<modul>.ts
 * - Gunakan Zod `safeParse` agar error validasi tampil rapi per field (tidak crash).
 * - Panggil `revalidatePath` sebelum `redirect`.
 */

'use server';

import { z } from 'zod';
import { sql } from '@vercel/postgres';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export type ActionState = {
  errors?: Record<string, string[]>;
  message?: string | null;
};

const ExampleSchema = z.object({
  name: z.string().trim().min(2, { message: 'Nama minimal 2 karakter.' }),
});

export async function createExampleAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const validated = ExampleSchema.safeParse({
    name: formData.get('name'),
  });

  if (!validated.success) {
    return {
      errors: validated.error.flatten().fieldErrors,
      message: 'Periksa kembali input Anda.',
    };
  }

  try {
    await sql`
      INSERT INTO example_table (name)
      VALUES (${validated.data.name})
    `;
  } catch (error) {
    console.error('Database Error:', error);
    return { message: 'Gagal menyimpan data ke database.' };
  }

  revalidatePath('/dashboard');
  redirect('/dashboard');
}

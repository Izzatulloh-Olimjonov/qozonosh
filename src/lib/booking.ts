import { z } from "zod";

import { branches, type Branch } from "@/data/oshxona";

export const MAX_GUESTS = 40;

/** Hourly slots from opening until one hour before closing. */
export function timeSlots(branch: Pick<Branch, "openHour" | "closeHour">): string[] {
  const slots: string[] = [];
  for (let h = branch.openHour; h < branch.closeHour; h++) {
    slots.push(`${String(h).padStart(2, "0")}:00`);
  }
  return slots;
}

/** Today's date in Tashkent (UTC+5) as YYYY-MM-DD. */
export function tashkentToday(now: Date): string {
  return new Date(now.getTime() + 5 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

export const bookingSchema = z
  .object({
    name: z.string().trim().min(2, "Ismingizni yozing").max(80),
    phone: z
      .string()
      .trim()
      .max(30)
      .refine((v) => v.replace(/\D/g, "").length >= 9, "Telefon raqamini to‘liq yozing"),
    branchId: z.string().refine((v) => branches.some((b) => b.id === v), "Filialni tanlang"),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Sanani tanlang"),
    time: z.string().min(1, "Vaqtni tanlang"),
    guests: z
      .number({ message: "Necha kishi ekanini yozing" })
      .int()
      .min(1, "Kamida 1 kishi")
      .max(MAX_GUESTS, `Ko‘pi bilan ${MAX_GUESTS} kishi`),
    note: z.string().trim().max(500).default(""),
    // Hidden field: a person leaves it empty.
    trap: z.string().max(200).default(""),
  })
  .superRefine((v, ctx) => {
    const branch = branches.find((b) => b.id === v.branchId);
    if (branch && !timeSlots(branch).includes(v.time)) {
      ctx.addIssue({ code: "custom", path: ["time"], message: "Bu vaqtda filial ishlamaydi" });
    }
  });

export type BookingInput = z.input<typeof bookingSchema>;

/** Checks the form, including that the date is not in the past. Returns the first problem, if any. */
export function validateBooking(input: unknown, now: Date) {
  const parsed = bookingSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false as const, error: parsed.error.issues[0]?.message ?? "Ma’lumot noto‘g‘ri" };
  }
  if (parsed.data.date < tashkentToday(now)) {
    return { ok: false as const, error: "O‘tib ketgan sanani tanlab bo‘lmaydi" };
  }
  return { ok: true as const, data: parsed.data };
}

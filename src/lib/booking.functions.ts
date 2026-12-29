import { notifyOwner } from "@lovable.dev/email-js";
import { createServerFn } from "@tanstack/react-start";

import { branches } from "@/data/oshxona";

import { bookingSchema, tashkentToday } from "./booking";

export const submitBooking = createServerFn({ method: "POST" })
  .inputValidator((d) => bookingSchema.parse(d))
  .handler(async ({ data }) => {
    if (data.date < tashkentToday(new Date())) {
      return { ok: false as const, error: "O‘tib ketgan sanani tanlab bo‘lmaydi" };
    }
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("booking_requests").insert({
      id,
      name: data.name,
      phone: data.phone,
      branch_id: data.branchId,
      visit_date: data.date,
      visit_time: data.time,
      guests: data.guests,
      note: data.note,
    });
    if (error) {
      console.error("booking insert failed", error.message);
      return { ok: false as const, error: "Ariza yuborilmadi. Iltimos, telefon qiling." };
    }
    if (data.trap) return { ok: true as const }; // a bot or a check: stored, not emailed

    const branch = branches.find((b) => b.id === data.branchId)?.name ?? data.branchId;
    await notifyOwner(
      {
        subject: "Yangi stol band qilish arizasi",
        text: [
          `Ism: ${data.name}`,
          `Telefon: ${data.phone}`,
          `Filial: ${branch}`,
          `Sana: ${data.date}, soat ${data.time}`,
          `Mehmonlar: ${data.guests}`,
          data.note ? `Izoh: ${data.note}` : "",
        ]
          .filter(Boolean)
          .join("\n"),
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `booking-${id}` },
    );
    return { ok: true as const };
  });

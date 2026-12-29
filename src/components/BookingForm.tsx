import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { branches } from "@/data/oshxona";
import { MAX_GUESTS, tashkentToday, timeSlots, validateBooking } from "@/lib/booking";
import { submitBooking } from "@/lib/booking.functions";

const fieldClass = "h-11 bg-card text-base md:text-base";

export function BookingForm() {
  const submit = useServerFn(submitBooking);
  const [branchId, setBranchId] = useState("");
  const [time, setTime] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const branch = branches.find((b) => b.id === branchId);
  const slots = branch ? timeSlots(branch) : [];

  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (res) => {
      if (res.ok) setDone(true);
      else setError(res.error);
    },
    onError: () => setError("Ariza yuborilmadi. Iltimos, telefon qiling."),
  });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const f = new FormData(e.currentTarget);
    const text = (k: string) => String(f.get(k) ?? "");
    const checked = validateBooking(
      {
        name: text("name"),
        phone: text("phone"),
        branchId,
        date: text("date"),
        time,
        guests: Number(text("guests")),
        note: text("note"),
        trap: text("website"),
      },
      new Date(),
    );
    if (!checked.ok) {
      setError(checked.error);
      return;
    }
    mutation.mutate({ data: checked.data });
  }

  if (done) {
    return (
      <div role="status" className="rounded-md border border-border bg-card p-8">
        <h3 className="text-3xl text-gold">Arizangiz qabul qilindi</h3>
        <p className="mt-3 text-lg text-muted-foreground">
          Tasdiqlash uchun siz yozgan raqamga qo‘ng‘iroq qilamiz.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div className="grid gap-2">
        <Label htmlFor="bk-name">Ismingiz</Label>
        <Input id="bk-name" name="name" autoComplete="name" className={fieldClass} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="bk-phone">Telefon</Label>
        <Input
          id="bk-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+998 90 123 45 67"
          className={fieldClass}
        />
      </div>
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="bk-branch">Qaysi oshxona</Label>
        <Select
          value={branchId}
          onValueChange={(v) => {
            setBranchId(v);
            setTime("");
          }}
        >
          <SelectTrigger id="bk-branch" className={fieldClass}>
            <SelectValue placeholder="Filialni tanlang" />
          </SelectTrigger>
          <SelectContent>
            {branches.map((b) => (
              <SelectItem key={b.id} value={b.id}>
                {b.name} — {b.hours.replace("Har kuni ", "")}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="bk-date">Sana</Label>
        <Input
          id="bk-date"
          name="date"
          type="date"
          min={tashkentToday(new Date())}
          suppressHydrationWarning
          className={fieldClass}
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="bk-time">Vaqt</Label>
        <Select value={time} onValueChange={setTime} disabled={!branch}>
          <SelectTrigger id="bk-time" className={fieldClass}>
            <SelectValue placeholder={branch ? "Vaqtni tanlang" : "Avval filialni tanlang"} />
          </SelectTrigger>
          <SelectContent>
            {slots.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="bk-guests">Necha kishi</Label>
        <Input
          id="bk-guests"
          name="guests"
          type="number"
          inputMode="numeric"
          min={1}
          max={MAX_GUESTS}
          defaultValue={2}
          className={fieldClass}
        />
      </div>
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="bk-note">Izoh (ixtiyoriy)</Label>
        <Textarea
          id="bk-note"
          name="note"
          rows={3}
          placeholder="Masalan: tug‘ilgan kun, bolalar stuli kerak"
          className="bg-card text-base md:text-base"
        />
      </div>
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="sm:col-span-2">
        {error ? (
          <p role="alert" className="mb-3 text-destructive">
            {error}
          </p>
        ) : null}
        <Button
          type="submit"
          size="lg"
          disabled={mutation.isPending}
          className="h-12 rounded-full px-8 text-base"
        >
          {mutation.isPending ? "Yuborilmoqda…" : "Ariza yuborish"}
        </Button>
      </div>
    </form>
  );
}

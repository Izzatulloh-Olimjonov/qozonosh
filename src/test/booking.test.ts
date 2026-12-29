import { describe, expect, it } from "vitest";

import { branches } from "@/data/oshxona";
import { timeSlots, validateBooking } from "@/lib/booking";

const now = new Date("2026-12-28T15:00:00Z"); // 20:00 in Tashkent, 28 Dec
const good = {
  name: "Aziz",
  phone: "+998 90 123 45 67",
  branchId: "chorsu",
  date: "2026-12-29",
  time: "11:00",
  guests: 4,
  note: "",
  trap: "",
};

describe("table booking rules", () => {
  it("accepts a complete request", () => {
    expect(validateBooking(good, now).ok).toBe(true);
  });
  it("rejects a date in the past but allows today", () => {
    expect(validateBooking({ ...good, date: "2026-12-27" }, now).ok).toBe(false);
    expect(validateBooking({ ...good, date: "2026-12-28" }, now).ok).toBe(true);
  });
  it("rejects a time when the branch is closed", () => {
    // Chorsu works 07:00 – 16:00
    expect(validateBooking({ ...good, time: "19:00" }, now).ok).toBe(false);
    expect(validateBooking({ ...good, branchId: "yunusobod", time: "19:00" }, now).ok).toBe(true);
  });
  it("needs a name, a full phone number and 1 to 40 guests", () => {
    expect(validateBooking({ ...good, name: "" }, now).ok).toBe(false);
    expect(validateBooking({ ...good, phone: "123" }, now).ok).toBe(false);
    expect(validateBooking({ ...good, guests: 0 }, now).ok).toBe(false);
    expect(validateBooking({ ...good, guests: 41 }, now).ok).toBe(false);
  });
  it("offers slots only inside opening hours", () => {
    const chorsu = branches.find((b) => b.id === "chorsu")!;
    const slots = timeSlots(chorsu);
    expect(slots[0]).toBe("07:00");
    expect(slots.at(-1)).toBe("15:00");
  });
});

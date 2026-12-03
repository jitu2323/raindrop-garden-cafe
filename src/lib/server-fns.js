import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";

const dhakaToday = () => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
};

const reservationSchema = z.object({
  guest_name: z.string().trim().min(1).max(80),
  phone: z.string().trim().regex(/^(?:01\d{9}|\+8801\d{9})$/, "Enter a valid Bangladesh mobile number."),
  email: z.string().trim().max(120).optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => Number.isFinite(Date.parse(value)) && value >= dhakaToday(), "Reservation date cannot be in the past."),
  time: z.string().trim().min(3).max(12),
  party_size: z.number().int().min(1).max(12),
  notes: z.string().trim().max(500).optional(),
  website: z.string().max(200).optional(),
});

export const createReservation = createServerFn({ method: "POST" })
  .validator(reservationSchema)
  .handler(async ({ data, context }) => {
    if (data.website?.trim()) {
      throw Object.assign(new Error("Invalid submission."), { status: 400, code: "HONEYPOT_REJECTED" });
    }
    const base44 = context.getBase44();
    const record = await base44.asServiceRole.entities.Reservation.create({
      guest_name: data.guest_name,
      phone: data.phone,
      email: data.email || undefined,
      date: data.date,
      time: data.time,
      party_size: data.party_size,
      notes: data.notes || undefined,
      status: "new",
    });
    return { id: record.id };
  });

export const listReservations = createServerFn({ method: "GET" })
  .middleware([requireUser])
  .handler(({ context }) => {
    if (context.user.role !== "admin") {
      throw new Error("Only cafe administrators can view reservations.");
    }
    return context.getBase44().entities.Reservation.list("-created_date", 200);
  });

export const updateReservationStatus = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      id: z.string().min(1).max(64),
      status: z.enum(["new", "confirmed", "declined"]),
    }),
  )
  .handler(({ data, context }) => {
    if (context.user.role !== "admin") {
      throw new Error("Only the cafe admin can change a booking request.");
    }
    return context.getBase44().entities.Reservation.update(data.id, { status: data.status });
  });
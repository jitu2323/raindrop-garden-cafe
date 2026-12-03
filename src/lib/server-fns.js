import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";

const reservationSchema = z.object({
  guest_name: z.string().trim().min(2).max(80),
  phone: z.string().trim().min(6).max(24),
  email: z.string().trim().max(120).optional(),
  date: z.string().trim().min(8).max(10),
  time: z.string().trim().min(3).max(12),
  party_size: z.number().int().min(1).max(30),
  notes: z.string().trim().max(500).optional(),
});

export const createReservation = createServerFn({ method: "POST" })
  .validator(reservationSchema)
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const record = await base44.asServiceRole.entities.Reservation.create({
      ...data,
      email: data.email || undefined,
      notes: data.notes || undefined,
      status: "new",
    });
    return { id: record.id };
  });

export const listReservations = createServerFn({ method: "GET" })
  .middleware([requireUser])
  .handler(({ context }) => context.getBase44().entities.Reservation.list("-created_date", 200));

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
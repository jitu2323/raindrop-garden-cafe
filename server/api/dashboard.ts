import { createError, defineEventHandler } from "h3";

// This sample does not expose dashboard API data. Return 401 until a
// server-authenticated staff API is deliberately implemented.
export default defineEventHandler(() => {
  throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
});

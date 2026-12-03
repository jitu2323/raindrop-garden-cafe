import { createError, defineEventHandler } from "h3";

// No dashboard API is exposed by this sample site. Keep all dashboard API paths
// closed until a server-authenticated staff API is implemented.
export default defineEventHandler(() => {
  throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
});

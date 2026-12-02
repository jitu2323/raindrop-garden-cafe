import { createClient } from "@base44/sdk";

const appId = import.meta.env.VITE_BASE44_APP_ID || "6b0f20c66600bd0862e7271c";

// This frontend is hosted outside Base44. Use the public app ID so the SDK talks
// directly to the Base44 backend instead of expecting Base44-injected request headers.
export const base44 = createClient({ appId });

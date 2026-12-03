// Base44's managed error reporter depends on Cloudflare Workers bindings.
// This deployment uses Vercel/Nitro, so keep the middleware API compatible
// without importing Cloudflare-only modules.
export const recordFunctionError = () => {};
export const recordRequestError = () => {};
export const recordRouteError = () => {};
export const recordErrorResponse = () => {};

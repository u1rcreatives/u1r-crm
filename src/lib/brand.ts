/**
 * Per-deployment branding (U1R).
 *
 * Every client install runs the same code; only these build-time
 * environment variables change. NEXT_PUBLIC_* values are inlined at
 * build time, so redeploy after changing them.
 *
 *   NEXT_PUBLIC_APP_NAME        Shown in the sidebar and browser tab.
 *   NEXT_PUBLIC_BRAND_COLOR     Hex colour for the favicon tile.
 *   NEXT_PUBLIC_DEFAULT_THEME   Accent theme: violet | emerald | cobalt | amber | rose
 *   NEXT_PUBLIC_SIGNUP_ENABLED  "true" to allow public sign-up. Anything else
 *                               (including unset) keeps the install invite-only.
 */

export const BRAND = {
  name: process.env.NEXT_PUBLIC_APP_NAME?.trim() || "U1R CRM",
  color: process.env.NEXT_PUBLIC_BRAND_COLOR?.trim() || "#1762AA",
} as const;

export const SIGNUP_ENABLED =
  process.env.NEXT_PUBLIC_SIGNUP_ENABLED?.trim().toLowerCase() === "true";

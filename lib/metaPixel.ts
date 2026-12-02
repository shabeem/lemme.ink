// Meta (Facebook) Pixel helpers.
// The Pixel ID is public by design; it comes from NEXT_PUBLIC_META_PIXEL_ID.
// When the variable is not set, nothing is loaded and every call is a no-op.

const RAW_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? '';

// Only digits are accepted, so the value can be safely inlined into a script.
export const META_PIXEL_ID = /^\d{5,20}$/.test(RAW_PIXEL_ID.trim()) ? RAW_PIXEL_ID.trim() : '';

type Fbq = (...args: unknown[]) => void;

function getFbq(): Fbq | null {
  if (typeof window === 'undefined') return null;
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  return typeof fbq === 'function' ? fbq : null;
}

// Tracking must never break the site: every call is wrapped and swallowed.
export function trackMetaEvent(
  event: string,
  params?: Record<string, unknown>,
  options?: { eventID?: string; custom?: boolean }
) {
  try {
    const fbq = getFbq();
    if (!fbq) return;
    const args: unknown[] = [options?.custom ? 'trackCustom' : 'track', event, params ?? {}];
    if (options?.eventID) args.push({ eventID: options.eventID });
    fbq(...args);
  } catch {
    /* ignore tracking errors */
  }
}

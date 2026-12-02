// ChatGPT Ads (OpenAI) Measurement Pixel helpers.
// Docs: https://developers.openai.com/ads/measurement-pixel
// The Pixel ID is public by design; it comes from NEXT_PUBLIC_OPENAI_PIXEL_ID.
// When the variable is not set, nothing is loaded and every call is a no-op.

const RAW_PIXEL_ID = (process.env.NEXT_PUBLIC_OPENAI_PIXEL_ID ?? '').trim();

// Only letters, digits, "_" and "-" are accepted, so the value can be safely
// inlined into a script.
export const OPENAI_PIXEL_ID = /^[A-Za-z0-9_-]{6,64}$/.test(RAW_PIXEL_ID) ? RAW_PIXEL_ID : '';

type Oaiq = (...args: unknown[]) => void;

function getOaiq(): Oaiq | null {
  if (typeof window === 'undefined') return null;
  const oaiq = (window as unknown as { oaiq?: Oaiq }).oaiq;
  return typeof oaiq === 'function' ? oaiq : null;
}

// Booking request IDs already reported as appointment_scheduled in this page
// session. Guards against the same successful request being reported twice.
const reportedAppointments = new Set<string>();

export function reportAppointmentScheduled(requestId: string) {
  if (!requestId || reportedAppointments.has(requestId)) return;
  reportedAppointments.add(requestId);
  measureOpenAIEvent('appointment_scheduled', { type: 'customer_action' }, { event_id: requestId });
}

// Tracking must never break the site: every call is wrapped and swallowed.
export function measureOpenAIEvent(
  event: string,
  data: Record<string, unknown>,
  options?: Record<string, unknown>
) {
  try {
    const oaiq = getOaiq();
    if (!oaiq) return;
    if (options) oaiq('measure', event, data, options);
    else oaiq('measure', event, data);
  } catch {
    /* ignore tracking errors */
  }
}

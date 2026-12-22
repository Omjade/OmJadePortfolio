// Sends an anonymous event to Plausible if it is loaded. Never personal data.
type Props = Record<string, string>;
export function track(event: string, props?: Props) {
  const w = window as unknown as { plausible?: (e: string, o?: { props?: Props }) => void };
  try {
    w.plausible?.(event, props ? { props } : undefined);
  } catch {
    // analytics must never break a form
  }
}

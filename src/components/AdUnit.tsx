export type AdSlotLocation =
  | "homepage-banner"
  | "header"
  | "content"
  | "sidebar"
  | "kundli-result"
  | "blog"
  | "footer";

interface AdUnitProps {
  location: AdSlotLocation;
  /** Keep false until Google AdSense account approval and admin enablement. */
  enabled?: boolean;
  /** Optional AdSense unit slot ID once approved. */
  adSlotId?: string;
}

/**
 * Policy-safe reusable AdSense slot wrapper.
 * - Renders null when disabled or when NEXT_PUBLIC_ADSENSE_CLIENT is unset.
 * - Never renders fake ads, misleading content, or form-obstructing overlays.
 */
export default function AdUnit({
  location,
  enabled = false,
  adSlotId,
}: AdUnitProps) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  if (!enabled || !client || !adSlotId) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      data-ad-location={location}
      className="mx-auto my-8 max-w-4xl px-4 text-center"
    >
      <span className="mb-1 block text-[10px] uppercase tracking-widest text-[#B9B4D5]/60">
        Advertisement
      </span>
      <ins
        className="adsbygoogle block"
        style={{ display: "block", minHeight: 90 }}
        data-ad-client={client}
        data-ad-slot={adSlotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}

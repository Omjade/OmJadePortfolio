import Script from "next/script";

// Plausible: visit counts without cookies or personal data. Loads only when the domain is set.
export default function Analytics() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  if (!domain) return null;
  return (
    <>
      <Script defer data-domain={domain} src="https://plausible.io/js/script.outbound-links.file-downloads.tagged-events.js" strategy="afterInteractive" />
      <Script id="plausible-queue" strategy="afterInteractive">
        {"window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)}"}
      </Script>
    </>
  );
}

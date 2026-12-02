import Script from 'next/script';
import { OPENAI_PIXEL_ID } from '@/lib/openaiPixel';

// Loads the ChatGPT Ads Measurement Pixel and sends page_viewed.
// Renders nothing when NEXT_PUBLIC_OPENAI_PIXEL_ID is not configured.
export default function OpenAIPixel() {
  if (!OPENAI_PIXEL_ID) return null;

  return (
    <Script id="openai-ads-pixel" strategy="afterInteractive">
      {`(function (w, d, s, u) {
  if (w.oaiq) return;
  var q = function () { q.q.push(arguments); };
  q.q = [];
  w.oaiq = q;
  var js = d.createElement(s);
  js.async = true;
  js.src = u;
  var f = d.getElementsByTagName(s)[0];
  f.parentNode.insertBefore(js, f);
})(window, document, "script", "https://bzrcdn.openai.com/sdk/oaiq.min.js");
oaiq("init", { pixelId: "${OPENAI_PIXEL_ID}" });
oaiq("measure", "page_viewed", { type: "contents" });`}
    </Script>
  );
}

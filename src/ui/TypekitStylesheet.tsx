import { FC } from "react";

const TYPEKIT_URL = "https://use.typekit.net/cnq3ltd.css";

// The font waits for the load event, so that it neither blocks rendering nor
// competes with the hero image for bandwidth. Until it has arrived, titles use
// the metric-adjusted fallbacks defined in globals.css.
const loadStylesheet = `addEventListener("load",function(){var l=document.createElement("link");l.rel="stylesheet";l.href="${TYPEKIT_URL}";document.head.appendChild(l)})`;

export const TypekitStylesheet: FC = () => (
  <>
    <script dangerouslySetInnerHTML={{ __html: loadStylesheet }} />
    <noscript>
      {/* eslint-disable-next-line @next/next/no-css-tags */}
      <link rel="stylesheet" href={TYPEKIT_URL} />
    </noscript>
  </>
);

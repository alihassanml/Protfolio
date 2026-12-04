import { profiles, site } from "./site";

/** The one Person every page's structured data points back to. */
export const personId = `${site.url}/#person`;
export const websiteId = `${site.url}/#website`;

export const address = {
  "@type": "PostalAddress",
  addressLocality: "Lahore",
  addressRegion: "Punjab",
  addressCountry: "PK",
} as const;

export const sameAs = profiles.map((profile) => profile.href);

/** Serialise JSON-LD for a <script> tag, escaping "<" so no value can close it. */
export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

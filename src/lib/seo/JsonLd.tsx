type JsonLdProps = {
  data: Record<string, unknown>;
};

// Structured data (schema.org) for search engines. "<" is written as its
// escape, so a text can never close the script element.
export function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(
    /</g,
    "\\u003c",
  );

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

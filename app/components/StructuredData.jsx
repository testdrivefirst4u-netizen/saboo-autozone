// Renders one or more schema.org JSON-LD blocks. Pass a single object or
// an array of objects (each already including its own @context/@type).
export default function StructuredData({ data }) {
  const items = Array.isArray(data) ? data : [data];

  return items.map((item, i) => (
    <script
      key={i}
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
    />
  ));
}

import React from 'react';

export default function SchemaMarkup() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Store",
    "name": "StrideX",
    "description": "Premium footwear for men and women.",
    "url": "https://ais-pre-ql62eovjekyd656xpzyfmv-707259401243.asia-southeast1.run.app",
    "telephone": "+1-800-555-0199",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123 Shoe Ave",
      "addressLocality": "New York",
      "addressRegion": "NY",
      "postalCode": "10001",
      "addressCountry": "US"
    },
    "sameAs": [
      "https://instagram.com/stridex",
      "https://twitter.com/stridex",
      "https://facebook.com/stridex"
    ]
  };

  return (
    <script 
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

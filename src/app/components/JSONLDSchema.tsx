import { useEffect } from "react";

export function JSONLDSchema() {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "MusicGroup",
      name: "Sir Tosin Alao",
      alternateName: "Sir T",
      description:
        "Nigerian gospel and Afrofusion artist with 40+ years of music ministry experience. Music Pastor at Trinity House Church, Lagos.",
      genre: ["Gospel", "Afrofusion", "Highlife", "Afro Ballad"],
      foundingDate: "1986",
      foundingLocation: {
        "@type": "Place",
        name: "Ibadan, Oyo State, Nigeria",
      },
      member: {
        "@type": "Person",
        name: "Tosin Alao",
        jobTitle: "Music Pastor",
        worksFor: {
          "@type": "Organization",
          name: "Trinity House Church",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Lagos",
            addressCountry: "Nigeria",
          },
        },
      },
      sameAs: [
        "https://instagram.com",
        "https://facebook.com",
        "https://youtube.com",
        "https://twitter.com",
      ],
      url: window.location.origin,
    });

    document.head.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return null;
}

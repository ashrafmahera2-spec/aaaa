import React from "react";
import { Helmet } from "react-helmet-async";
import { useApp } from "../../context/AppContext";

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  article?: boolean;
}

export const SEO = ({ title, description, image, article }: SEOProps) => {
  const { lang, siteConfig } = useApp();
  
  const siteTitle = siteConfig.heroTitle[lang];
  const siteDesc = siteConfig.heroSub[lang];
  
  const seoTitle = title ? `${title} | ${siteTitle}` : siteTitle;
  const seoDesc = description || siteDesc;
  const seoImage = image || siteConfig.heroImage;

  return (
    <Helmet>
      <title>{seoTitle}</title>
      <meta name="description" content={seoDesc} />
      
      <meta property="og:title" content={seoTitle} />
      <meta property="og:description" content={seoDesc} />
      <meta property="og:image" content={seoImage} />
      
      <meta name="twitter:title" content={seoTitle} />
      <meta name="twitter:description" content={seoDesc} />
      <meta name="twitter:image" content={seoImage} />
      
      {article && <meta property="og:type" content="article" />}
      
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Capital Charcoal - فحم العاصمة",
          "image": siteConfig.heroImage,
          "logo": siteConfig.logo,
          "@id": window.location.origin,
          "url": window.location.origin,
          "telephone": siteConfig.phone,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": siteConfig.address.en,
            "addressLocality": "Damietta",
            "addressRegion": "Damietta",
            "postalCode": "34517",
            "addressCountry": "EG"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": 31.4287,
            "longitude": 31.6606
          },
          "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday"
            ],
            "opens": "08:00",
            "closes": "22:00"
          },
          "sameAs": [
             siteConfig.facebook,
             siteConfig.instagram
          ].filter(Boolean)
        })}
      </script>
    </Helmet>
  );
};

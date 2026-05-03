import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import CursorGlow from "./components/CursorGlow";
import "./globals.css";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

// ترقية الـ Metadata لتصدر محركات البحث (SEO) ودعم منصات التواصل (Open Graph)
export const metadata: Metadata = {
  title: "Younes Sadeki - Premium Web Developer, Designer & Media Buyer",
  description:
    "Premium personal portfolio for Younes Sadeki — Expert Full-Stack Web Developer, Media Buyer, and Graphic Designer providing futuristic UI/UX and automated digital solutions.",
  keywords: [
    "Younes Sadeki",
    "Full-Stack Web Developer",
    "Graphic Designer",
    "Media Buyer",
    "UI/UX Design",
    "Workflow Automation",
    "Premium Tech Aesthetic",
    "Digital Agency",
    "United Arab Emirates",
    "Worldwide"
  ],
  openGraph: {
    title: "Younes Sadeki | Premium Digital Solutions",
    description: "Expert Web Developer, Graphic Designer & Media Buyer.",
    url: "https://sadekiyounes.online/", // تذكر تغيير هذا إلى رابط موقعك الحقيقي لاحقاً
    siteName: "Younes Sadeki Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  
  // كود تهيئة الذكاء الاصطناعي (GEO) ومحركات البحث المتقدمة
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Younes Sadeki - Premium Digital Agency",
    "image": "https://sadekiyounes.online//my-photo.png", // تذكر تحديث الرابط لاحقاً
    "description": "Expert Full-Stack Web Developer, Media Buyer, and Graphic Designer providing futuristic UI/UX and automated digital solutions.",
    "url": "https://sadekiyounes.online/", // تذكر تحديث الرابط لاحقاً
    "telephone": "+213699060399",
    "areaServed": [
      { "@type": "Country", "name": "Worldwide" },
      { "@type": "Country", "name": "United Arab Emirates" }
    ],
    "knowsAbout": [
      "Web Development",
      "React",
      "Next.js",
      "UI/UX Design",
      "Media Buying",
      "Brand Identity",
      "N8N Automation",
      "Performance Marketing"
    ],
    "priceRange": "$$$"
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${poppins.variable} font-sans antialiased`}>
        <CursorGlow />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
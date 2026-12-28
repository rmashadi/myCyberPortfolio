import type { Metadata } from "next";
import { inter } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: "R Handika | Penetration Tester",
    template: "%s | R Handika"
  },
  description: "Portfolio of R Handika - Penetration Tester at Peruri. Specialized in Web & Mobile Application Penetration Testing, Vulnerability Research, and Offensive Security.",
  keywords: ["Penetration Testing", "Offensive Security", "Bug Bounty", "Web Security", "Mobile Security", "eMAPT", "R Handika", "Peruri"],
  authors: [{ name: "R Handika" }],
  creator: "R Handika",
  openGraph: {
    title: "R Handika | Penetration Tester",
    description: "Portfolio of R Handika - Penetration Tester at Peruri. Specialized in Web & Mobile Application Penetration Testing, Vulnerability Research, and Offensive Security.",
    url: "/",
    siteName: "R Handika | Penetration Tester",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "R Handika - Penetration Tester",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "R Handika | Penetration Tester",
    description: "Portfolio of R Handika - Penetration Tester specializing in Offensive Security",
    images: ["/og-image.png"],
    creator: "@_d4r4hb1rv",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "R Handika",
    jobTitle: "Penetration Tester",
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    sameAs: [
      "https://github.com/rmashadi",
      "https://x.com/_d4r4hb1rv",
      "https://medium.com/@darahbiru",
      "https://www.linkedin.com/in/mashan-id/",
    ],
    description: "Penetration Tester specializing in Web & Mobile Application Security, Vulnerability Research, and Offensive Security.",
    image: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/og-image.png`,
    knowsAbout: ["Penetration Testing", "Web Application Security", "Mobile Application Security", "Vulnerability Research", "Bug Bounty", "OWASP", "Burp Suite"],
  };

  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {/* Microsoft Clarity Analytics */}
        {process.env.NEXT_PUBLIC_CLARITY_ID && (
          <script
            type="text/javascript"
            dangerouslySetInnerHTML={{
              __html: `
                (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                })(window, document, "clarity", "script", ${JSON.stringify(process.env.NEXT_PUBLIC_CLARITY_ID)});
              `,
            }}
          />
        )}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

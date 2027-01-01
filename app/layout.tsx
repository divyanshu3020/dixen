import type { Metadata } from "next";
import { Geist, Geist_Mono, Comforter_Brush } from "next/font/google";
import localFont from "next/font/local";
import { SITE } from "@/lib/site";
import { experiences, projects, skillGroups } from "@/data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const comforter = Comforter_Brush({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-comforter",
  display: "swap",
});

const docallisme = localFont({
  src: "../public/fonts/DOCALLISME ON STREET.ttf",
  variable: "--font-docallisme",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  verification: {
    google: "xKgqzeIExr7-mK4PPFCZzUsWeqPgnoWd4wbRT8InR7U",
  },
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
    siteName: `${SITE.name} — ${SITE.alternateName}`,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    creator: "@Divyans25218905",
  },
  category: "technology",
};

function buildJsonLd() {
  const allSkills = skillGroups.flatMap((g) => g.items.map((i) => i.name));
  const currentRole = experiences.find((e) => e.current);

  const person = {
    "@type": "Person",
    "@id": `${SITE.url}/#person`,
    name: SITE.name,
    alternateName: [SITE.alternateName, SITE.stageName],
    url: SITE.url,
    image: `${SITE.url}/images/meava.png`,
    email: `mailto:${SITE.email}`,
    telephone: SITE.phone,
    jobTitle: SITE.jobTitle,
    description: SITE.description,
    nationality: {
      "@type": "Country",
      name: "India",
    },
    worksFor: currentRole
      ? {
          "@type": "Organization",
          name: currentRole.company,
        }
      : undefined,
    knowsAbout: allSkills,
    sameAs: [...SITE.sameAs],
  };

  const website = {
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: SITE.url,
    name: `${SITE.name} (${SITE.alternateName})`,
    description: SITE.description,
    inLanguage: "en",
    author: { "@id": `${SITE.url}/#person` },
  };

  const profilePage = {
    "@type": "ProfilePage",
    "@id": `${SITE.url}/#profilepage`,
    url: SITE.url,
    name: SITE.title,
    description: SITE.description,
    isPartOf: { "@id": `${SITE.url}/#website` },
    mainEntity: { "@id": `${SITE.url}/#person` },
    hasPart: {
      "@type": "ItemList",
      name: "Featured Projects",
      itemListElement: projects.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE.url}/projects/${p.slug}`,
        name: p.title,
      })),
    },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [person, website, profilePage],
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildJsonLd();

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${comforter.variable} ${docallisme.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}

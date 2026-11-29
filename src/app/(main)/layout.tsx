import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SITE_URL, SOCIALS } from "@/lib/site";
import NavBar from "@/components/nav-bar";
import { getLatestPost } from "@/lib/latest-post";
import Footer from "@/components/footer";
import SmoothScroll from "@/components/smoothscroll";
import ScrollToTop from "@/components/scroll-to-top";
import EdgeBlur from "@/components/edge-blur";
import RootTint from "@/components/root-tint";
import GoogleAnalytics from "@/components/google-analytics";
import Script from "next/script";

const duplicateSans = localFont({
  src: [
    {
      path: "../fonts/DuplicateSans-Light.ttf",
      weight: "300",
      style: "light",
    },
    {
      path: "../fonts/DuplicateSans.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/DuplicateSans-Medium.ttf",
      weight: "500",
      style: "medium",
    },
    {
      path: "../fonts/DuplicateSans-Bold.ttf",
      weight: "700",
      style: "bold",
    },
    {
      path: "../fonts/DuplicateSans-Heavy.ttf",
      weight: "800",
      style: "Heavy",
    },
  ],
  variable: "--duplicate-sans",
});

const graphikSans = localFont({
  src: [
    {
      path: "../fonts/Graphik/GraphikLight.otf",
      weight: "300",
      style: "Heavy",
    },
    {
      path: "../fonts/Graphik/GraphikRegular.otf",
      weight: "400",
      style: "light",
    },
    {
      path: "../fonts/Graphik/GraphikMedium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/Graphik/GraphikSemibold.otf",
      weight: "600",
      style: "medium",
    },
    {
      path: "../fonts/Graphik/GraphikBold.otf",
      weight: "700",
      style: "bold",
    },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Code Space | Gen Z Tech Community in Africa",
    template: "%s | Code Space",
  },
  description:
    "Code Space is a nonprofit community backing Africa's young developers, designers and founders with hackathons, mentorship and events, from their first line of code.",
  applicationName: "Code Space",
  authors: [{ name: "Code Space", url: SITE_URL }],
  creator: "Code Space",
  publisher: "Code Space",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Code Space",
    title: "Code Space | Gen Z Tech Community in Africa",
    description:
      "A nonprofit community backing Africa's young developers, designers and founders with hackathons, mentorship and events.",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Code Space, the Gen Z tech community in Africa" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@CodeSpaceHQ",
    creator: "@CodeSpaceHQ",
    title: "Code Space | Gen Z Tech Community in Africa",
    description:
      "A nonprofit community backing Africa's young developers, designers and founders with hackathons, mentorship and events.",
    images: ["/images/og.jpg"],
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
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NGO",
        "@id": `${SITE_URL}/#organization`,
        name: "Code Space",
        alternateName: ["Code Space Africa", "CodeSpace"],
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/images/icon.png`, width: 280, height: 280 },
        image: `${SITE_URL}/images/og.jpg`,
        description:
          "Code Space is a nonprofit Gen Z tech community backing young developers, designers and founders across Africa with hackathons, mentorship and events.",
        foundingDate: "2021",
        founder: { "@type": "Person", name: "Clinton Imaro" },
        email: "hello@codespaces.org",
        address: { "@type": "PostalAddress", addressLocality: "Abuja", addressCountry: "NG" },
        areaServed: { "@type": "Place", name: "Africa" },
        sameAs: SOCIALS,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Code Space",
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
      },
    ],
  };


  const latestPost = await getLatestPost();
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${graphikSans.className} ${duplicateSans.variable} antialiased lenis lenis-smooth`}>
        <SmoothScroll />
        <NavBar latestPost={latestPost} />
        <ScrollToTop />
        {children}
        <Footer />
        <EdgeBlur />
        <RootTint />
        <GoogleAnalytics />
      </body>
    </html>
  );
}

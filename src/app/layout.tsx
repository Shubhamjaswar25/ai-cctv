import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cleansphereinnovation.in"),
  title:
    "AI CCTV Monitoring Without New Hardware | CleanSphere Innovations (TOMS)",
  description:
    "Upgrade existing Hikvision, Dahua, CP Plus & ONVIF IP cameras into real-time AI alert systems in 24 hours. Zero new hardware. Book a free compatibility audit & demo with CleanSphere Innovations.",
  keywords: [
    "AI CCTV analytics",
    "TOMS anti-littering AI",
    "software-only CCTV AI",
    "RTSP AI monitoring",
    "WhatsApp CCTV alerts",
    "CleanSphere Innovations",
  ],
  openGraph: {
    title: "Is Your Existing CCTV Ready for Real-Time AI Alerts?",
    description:
      "Turn standard IP cameras and NVR/DVR setups into intelligent 24/7 AI alert systems without replacing a single camera.",
    type: "website",
    siteName: "CleanSphere Innovations Pvt. Ltd.",
    images: [
      {
        url: "/media/cctv-campus-plaza.jpg",
        width: 1280,
        height: 720,
        alt: "CleanSphere Innovations AI CCTV Analytics",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#f8fafc] text-slate-900 antialiased selection:bg-sky-100 selection:text-sky-900">
        {children}

        {/* Optional Google Analytics 4 / Google Ads tag (activates when env var is set) */}
        {gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`}
              strategy="afterInteractive"
            />
            <Script id="google-gtag-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaMeasurementId.replace(/'/g, "")}');`}
            </Script>
          </>
        )}

        {/* Optional Meta Pixel script (activates when env var is set) */}
        {metaPixelId && (
          <>
            <Script id="meta-pixel-init" strategy="afterInteractive">
              {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${metaPixelId.replace(/'/g, "")}');fbq('track','PageView');`}
            </Script>
            <noscript>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                height="1"
                width="1"
                style={{ display: "none" }}
                src={`https://www.facebook.com/tr?id=${encodeURIComponent(metaPixelId)}&ev=PageView&noscript=1`}
                alt=""
              />
            </noscript>
          </>
        )}
      </body>
    </html>
  );
}

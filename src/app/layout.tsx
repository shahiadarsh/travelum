import type { Metadata } from "next";
import { cormorant, openSans } from "@/app/fonts";
import "./globals.css";
import { Toaster } from "sonner";
import ConditionalHeader from "@/components/ConditionalHeader";
import Footer from "@/components/shared/Footer";
import TokenValidator from "@/components/TokenValidator";
import { ThemeProvider } from "@/components/theme-provider";
import ScrollToTop from "@/components/ui/ScrollToTop";

export const metadata: Metadata = {
  title: "Travelum - Digital Magazine Platform",
  description: "Discover and enjoy curated digital magazines and content",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: "/apple-touch-icon.png",
    other: [
      {
        rel: "android-chrome",
        url: "/android-chrome-192x192.png",
        sizes: "192x192",
      },
      {
        rel: "android-chrome",
        url: "/android-chrome-512x512.png",
        sizes: "512x512",
      },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "Travelum - Digital Magazine Platform",
    description: "Discover and enjoy curated digital magazines and content",
    siteName: "Travelum",
    images: [
      {
        url: "/android-chrome-512x512.png",
        width: 512,
        height: 512,
        alt: "Travelum Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Travelum - Digital Magazine Platform",
    description: "Discover and enjoy curated digital magazines and content",
    images: ["/android-chrome-512x512.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${openSans.variable} ${cormorant.variable}`}>
      <head>
        <script
          src="https://checkout.razorpay.com/v1/checkout.js"
          async
        ></script>
      </head>
      <body
        className={`min-h-screen flex flex-col antialiased ${openSans.className}`}
      >
        <ThemeProvider>
          <TokenValidator />
          <ConditionalHeader />
          <main className="flex-grow">{children}</main>
          <Footer />
          <ScrollToTop />
          <Toaster position="top-center" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}

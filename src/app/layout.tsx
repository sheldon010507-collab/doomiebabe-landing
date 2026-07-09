import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ilcapoproduction.com"),
  title: "Mosaico | Il Capo Production",
  description:
    "Buccellati - Bren heritage film - DIRECTOR Yuri Ancarani PRODUCTION Dugong Films ASSISTANT DIRECTOR Virginia Garra COMPOSITING Thomas Pilani COLOR Augustus Color Srl",
  icons: {
    icon: "/seo/favicon-32x32.png",
    apple: "/seo/apple-touch-icon.png",
  },
  openGraph: {
    title: "Mosaico | Il Capo Production",
    description:
      "Buccellati - Bren heritage film - DIRECTOR Yuri Ancarani PRODUCTION Dugong Films ASSISTANT DIRECTOR Virginia Garra COMPOSITING Thomas Pilani COLOR Augustus Color Srl",
    images: ["/images/mosaico/buccellati-hero.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

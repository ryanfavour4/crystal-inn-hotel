import type { Metadata, Viewport } from "next";
import { sansFont } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "CRYSTAL — A refined stay, redefined",
  description:
    "CRYSTAL — a refined stay, redefined. Contemporary design, thoughtful service and serene surroundings.",
  icons: {
    icon: "data:,",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={sansFont.className}>{children}</body>
    </html>
  );
}

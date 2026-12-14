import type { Metadata } from "next";
import "./globals.css";
import "./fonts.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://repflow.com"),
  title: "RepFlow. The builder behind the scenes for rep agencies.",
  description:
    "RepFlow builds the tools your sales and operations teams wish they had, connects them to the systems you already run, and keeps them working. Builders, not software, for manufacturers' rep agencies.",
  openGraph: {
    title: "RepFlow. The builder behind the scenes for rep agencies.",
    description:
      "Say what you wish you had. We build it, teach it, and keep it running.",
    url: "https://repflow.com",
    siteName: "RepFlow",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "Orbita — A Healthier Social Network",
  description: "Join the waitlist for Orbita, the social network that removes addictive algorithms and gives you control back.",
  openGraph: {
    title: "Orbita — A Healthier Social Network",
    description: "Join the waitlist for Orbita, the social network that removes addictive algorithms and gives you control back.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          storageKey="orbita-theme"
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}

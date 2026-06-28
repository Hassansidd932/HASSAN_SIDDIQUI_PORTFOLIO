import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers";
import { SiteShell } from "@/components/site-shell";
import { PortfolioProvider } from "@/lib/portfolio-store";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Muhammad Hassan Siddiqui - Electrical Engineering Student Portfolio",
  description: "A premium, modern portfolio for an Electrical Engineering student blending hardware, software, and thoughtful product design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <PortfolioProvider>
            <SiteShell>{children}</SiteShell>
          </PortfolioProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

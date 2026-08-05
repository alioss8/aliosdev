import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { ScoreProvider } from "@/components/providers/ScoreProvider";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Starfield } from "@/components/effects/Starfield";
import { ViewTrigger } from "@/components/gamification/ViewTrigger";
import { ScoreBadge } from "@/components/gamification/ScoreBadge";
import { AchievementToast } from "@/components/gamification/AchievementToast";
import { siteName, siteUrl } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — Frontend Developer`,
    template: `%s — ${siteName}`,
  },
  description:
    "React.js, Next.js ve TypeScript ile responsive ve ticari web uygulamaları geliştiren Frontend Developer Ali Osman İlik'in kişisel portfolyo sitesi.",
  openGraph: {
    title: `${siteName} — Frontend Developer`,
    description:
      "React.js, Next.js ve TypeScript ile responsive ve ticari web uygulamaları geliştiren Frontend Developer.",
    url: siteUrl,
    siteName,
    locale: "tr_TR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} — Frontend Developer`,
    description:
      "React.js, Next.js ve TypeScript ile responsive ve ticari web uygulamaları geliştiren Frontend Developer.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <Starfield />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <ScoreProvider>
            <Nav />
            <main className="flex-1">{children}</main>
            <ViewTrigger achievementId="footer">
              <Footer />
            </ViewTrigger>
            <ScoreBadge />
            <AchievementToast />
          </ScoreProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

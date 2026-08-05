import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { ScoreProvider } from "@/components/providers/ScoreProvider";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Starfield } from "@/components/effects/Starfield";
import { ViewTrigger } from "@/components/gamification/ViewTrigger";
import { ScoreBadge } from "@/components/gamification/ScoreBadge";
import { AchievementToast } from "@/components/gamification/AchievementToast";
import { Confetti } from "@/components/gamification/Confetti";
import { CommandPalette } from "@/components/command/CommandPalette";
import { siteName, siteUrl } from "@/lib/site";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin", "latin-ext"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "700"],
  subsets: ["latin", "latin-ext"],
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
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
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
            <Confetti />
            <CommandPalette />
          </ScoreProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}

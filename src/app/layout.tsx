import { Analytics } from "@vercel/analytics/next";
import { ArrowUp } from "lucide-react";
import type { Metadata } from "next";
import { Geist, Rethink_Sans } from "next/font/google";
import "./globals.css";
import { HomeNav } from "@/components/home/home-nav";
import { ContactLinks } from "@/components/layout/contact-links";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { site } from "@/lib/site";
import { themeInitScript } from "@/lib/theme";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const rethinkSans = Rethink_Sans({
  subsets: ["latin"],
  variable: "--font-rethink-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.bio,
  icons: { icon: site.icon },
};

const copyrightYear = new Date().getUTCFullYear();
const container = "mx-auto w-full min-w-0 max-w-4xl px-4 sm:px-6";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${rethinkSans.variable} scroll-smooth scheme-light-dark data-[theme=light]:scheme-light data-[theme=dark]:scheme-dark [&.dark]:scheme-dark`}
      suppressHydrationWarning
    >
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: Apply the saved theme before the first paint using a static script. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-svh flex-col" id="top">
        <a
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-10 focus:bg-background focus:p-2"
          href="#main-content"
        >
          Skip to content
        </a>
        <header className={`${container} py-2 sm:py-4`}>
          <HomeNav />
        </header>
        <main
          className={`${container} flex-1 pt-2 pb-4 text-base sm:py-6`}
          id="main-content"
          tabIndex={-1}
        >
          {children}
        </main>
        <footer className={`${container} pb-3 sm:pb-4`} id="bottom">
          <div className="flex flex-wrap items-center justify-between gap-x-1 text-xs text-muted-foreground sm:gap-x-5 sm:gap-y-1 sm:rounded-xl sm:bg-muted/60 sm:px-4 sm:py-2.5 sm:text-sm">
            <p className="hidden text-inherit sm:me-auto sm:block sm:w-auto">
              © {copyrightYear} {site.name}
            </p>
            <ContactLinks includeRss />
            <a
              className="inline-flex min-h-9 items-center gap-1 whitespace-nowrap transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-8"
              href="#top"
            >
              Back to top
              <ArrowUp aria-hidden="true" className="size-3 sm:size-3.5" />
            </a>
            <ThemeToggle />
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}

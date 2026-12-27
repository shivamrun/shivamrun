import { ArrowUp } from "lucide-react";
import type { Metadata } from "next";
import { Geist, Rethink_Sans } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { ContactLinks } from "@/components/layout/contact-links";
import { SiteNav } from "@/components/layout/site-nav";
import { ThemeSelect } from "@/components/layout/theme-select";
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
const container = "mx-auto w-full max-w-3xl px-4";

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
        <header
          className={`${container} flex flex-wrap items-center gap-3 py-4 [body:has(#home-page)_&]:hidden`}
        >
          <Link className="me-auto font-semibold" href="/">
            {site.name}
          </Link>
          <SiteNav />
          <ThemeSelect />
        </header>
        <main
          className={`${container} flex-1 py-6`}
          id="main-content"
          tabIndex={-1}
        >
          {children}
        </main>
        <footer className={`${container} pb-4`} id="bottom">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 rounded-xl bg-muted/60 px-4 py-3 text-sm text-muted-foreground">
            <small className="w-full text-sm sm:me-auto sm:w-auto">
              © {copyrightYear} {site.name}
            </small>
            <ContactLinks includeRss />
            <a
              className="inline-flex min-h-8 items-center gap-1 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2"
              href="#top"
            >
              Back to top
              <ArrowUp aria-hidden="true" className="size-3.5" />
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}

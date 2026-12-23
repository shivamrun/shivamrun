import type { Metadata } from "next";
import { Rethink_Sans } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { ContactLinks } from "@/components/layout/contact-links";
import { SiteNav } from "@/components/layout/site-nav";
import { ThemeSelect } from "@/components/layout/theme-select";
import { site } from "@/lib/site";
import { themeInitScript } from "@/lib/theme";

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
const container = "mx-auto w-full max-w-2xl px-4";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${rethinkSans.variable} scheme-light-dark data-[theme=light]:scheme-light data-[theme=dark]:scheme-dark [&.dark]:scheme-dark`}
      suppressHydrationWarning
    >
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: Apply the saved theme before the first paint using a static script. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-svh flex-col">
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
        <footer
          className={`${container} flex flex-wrap items-center justify-between gap-3 py-4`}
        >
          <small>
            © {copyrightYear} {site.ownerName}
          </small>
          <ContactLinks includeRss />
        </footer>
      </body>
    </html>
  );
}

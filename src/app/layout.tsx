import type { Metadata } from "next";
import { Rethink_Sans } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { ContactLinks } from "@/components/contact-links";
import { SiteNav } from "@/components/site-nav";
import { ThemeSelect } from "@/components/theme-select";
import { Separator } from "@/components/ui/separator";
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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={rethinkSans.variable} suppressHydrationWarning>
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: Apply the saved theme before the first paint using a static script. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <header className="site-header">
          <div className="site-width header-inner">
            <Link className="wordmark" href="/">
              {site.name}
            </Link>
            <SiteNav />
            <ThemeSelect />
          </div>
          <Separator className="site-width" decorative />
        </header>
        <main className="site-width site-main" id="main-content" tabIndex={-1}>
          {children}
        </main>
        <footer className="site-footer">
          <Separator className="site-width" decorative />
          <div className="site-width footer-inner">
            <small>
              © {copyrightYear} {site.ownerName}
            </small>
            <ContactLinks includeRss />
          </div>
        </footer>
      </body>
    </html>
  );
}

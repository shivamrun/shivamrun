import { InlineLogoLink } from "@/components/shared/inline-logo-link";
import { site } from "@/lib/site";

export function HomeIntro() {
  return (
    <section aria-labelledby="home-greeting" className="space-y-4">
      <h1 className="text-3xl md:text-4xl font-semibold leading-normal" id="home-greeting">
        Hi, I’m {site.ownerName}
      </h1>
      <div className="space-y-3 [&_p]:text-muted-foreground text-base mt-4 sm:mt-8">
        <p>
          I&apos;m a software developer based in Pune, India. I build developer
          tools, open-source software, and internet products under{" "}
          <InlineLogoLink
            href="https://github.com/evensurface"
            logo="/icons/evensurface.png"
            themeColor="#2050ff"
          >
            Even Surface
          </InlineLogoLink>
          .
        </p>
        <p>
          I&apos;m also a{" "}
          <InlineLogoLink
            href="https://context.dev"
            logo="/icons/context.dev.png"
            themeColor="#2060f0"
          >
            Context.dev
          </InlineLogoLink>{" "}
          ambassador, and my open-source work has been supported by{" "}
          <InlineLogoLink
            href="https://neon.com/"
            logo="/icons/neon.com.jpg"
            themeColor="#30d0a0"
          >
            Neon
          </InlineLogoLink>
          .
        </p>
        <div className="space-y-3 mt-5 sm:mt-8">
          <h2 className="text-lg font-semibold">Previously</h2>
          <p>
            I started with cybersecurity and bug bounty hunting at around 15,
            receiving acknowledgements from Microsoft and NCIIPC. My first
            open-source contribution was a security fix in{" "}
            <InlineLogoLink
              href="https://github.com/payloadcms/website/pull/243"
              logo="/icons/payloadcms.com.webp"
              themeColor="#808080"
            >
              Payload CMS
            </InlineLogoLink>
            .
          </p>
          <p>
            I previously worked as a Full-Stack Developer Intern at Shipfreight
            and have built products independently for clients.
          </p>
        </div>
        <div className="space-y-3 mt-5 sm:mt-8">
          <h2 className="text-lg font-semibold">On the side</h2>
          <p>
            I maintain{" "}
            <InlineLogoLink
              href="https://github.com/evensurface/better-auth-referral"
              logo="/icons/better-auth.com.jpg"
              themeColor="#808080"
            >
              Better Auth Referral
            </InlineLogoLink>
            , with over 17k NPM downloads, and{" "}
            <InlineLogoLink
              href="https://upload-sdk.dev"
              logo="/icons/upload-sdk.dev.jpg"
              themeColor="#00b0ff"
            >
              Upload SDK
            </InlineLogoLink>
            , a TypeScript library for direct-to-cloud uploads.
          </p>
          <p>
            I also run{" "}
            <InlineLogoLink
              href="https://coolmac.app"
              logo="/icons/coolmac.app.webp"
              themeColor="#808080"
            >
              Cool Mac Apps
            </InlineLogoLink>
            , a curated directory of macOS apps, despite not owning a Mac
            myself.
          </p>
        </div>
      </div>
    </section>
  );
}

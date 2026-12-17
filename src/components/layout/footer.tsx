import { HalalMark, UrduMark, Wordmark } from "@/components/ui/brand";
import { RESTAURANT } from "@/data/restaurant";
import { FOOTER_LINKS, SOCIAL_LINKS } from "@/data/site";

const linkClassName =
  "flex min-h-11 items-center text-bone/75 transition-colors hover:text-red";

export function Footer() {
  return (
    <footer className="pb-bar relative overflow-hidden border-t border-cream/10 bg-char pt-16 sm:pt-20">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="grid gap-10 sm:gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Wordmark size="md" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-bone/65">
              Authentic Lahori karahi, chargha and slow-cooked classics, served
              in Levenshulme since the kitchen opened its doors.
            </p>
            <HalalMark className="mt-6" />
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-ash">Visit</p>
            <address className="mt-4 text-sm leading-relaxed text-bone/80 not-italic">
              {RESTAURANT.address}
            </address>
            <p className="mt-3 text-sm text-bone/65">
              Open 7 days · hours vary
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow text-ash">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className={linkClassName}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-ash">Follow</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SOCIAL_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={linkClassName}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <UrduMark />
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-cream/10 pt-8">
          <svg
            viewBox="0 0 100 21"
            preserveAspectRatio="none"
            className="block h-[13vw] max-h-40 w-full select-none"
            aria-hidden
          >
            <text
              x="0"
              y="17.5"
              fill="currentColor"
              className="text-cream/8"
              style={{ fontFamily: "var(--font-display)", fontSize: "21px" }}
              textLength="100"
              lengthAdjust="spacingAndGlyphs"
            >
              LAHORI
            </text>
          </svg>
        </div>

        <div className="mt-6 flex flex-col gap-3 text-xs text-ash sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {RESTAURANT.name}. All rights reserved.
          </p>
          <p>Please tell staff about any allergies or dietary requirements.</p>
        </div>
      </div>
    </footer>
  );
}

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import ClientOnly from "@/components/ClientOnly";
import SectionSticker from "@/components/SectionSticker";
import { SITE } from "@/data/siteContent";

const TechText = dynamic(() => import("@/components/TechText"), { ssr: false });

const YEAR = new Date().getFullYear();

const SOCIAL = [
  { label: "Instagram", href: SITE.instagramUrl },
  { label: "LinkedIn", href: SITE.linkedinUrl },
  { label: "Email", href: `mailto:${SITE.email}` },
];

const OTHER = [
  { label: "Services", href: "/services" },
  { label: "Packages", href: "/packages" },
  { label: "Case studies", href: "/case-studies" },
];

function CornerArrow() {
  return (
    <div className="footer-corner" aria-hidden>
      <span className="footer-corner__bracket footer-corner__bracket--tl" />
      <span className="footer-corner__bracket footer-corner__bracket--tr" />
      <span className="footer-corner__bracket footer-corner__bracket--bl" />
      <span className="footer-corner__bracket footer-corner__bracket--br" />
      <svg
        className="footer-corner__arrow"
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
      >
        <path
          d="M7 7h14v14M21 7L7 21"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function Footer() {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="footer relative overflow-hidden border-t border-stelora-line"
      aria-labelledby="footer-heading"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 55% at 15% 0%, rgba(26, 48, 123, 0.07) 0%, transparent 55%), linear-gradient(180deg, #f9f7f2 0%, #f4f2ec 45%, #ebe7df 100%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 pb-8 pt-12 sm:px-8 md:px-10 md:pt-20 lg:px-14 lg:pt-24">
        {/* Top CTA */}
        <div className="flex items-start justify-between gap-6 border-b border-stelora-line/80 pb-10 md:gap-8 md:pb-14">
          <div className="min-w-0 flex-1">
            <h2 id="footer-heading" className="sr-only">
              Ready to discuss your next project?
            </h2>
            <div className="relative w-full max-w-[18ch] md:max-w-none">
              <div className="md:hidden">
                <p className="font-display text-[clamp(1.85rem,9vw,2.6rem)] font-bold leading-[0.95] tracking-[-0.035em] text-stelora-navy">
                  READY TO DISCUSS
                </p>
                <p className="mt-1 font-display text-[clamp(1.85rem,9vw,2.6rem)] font-bold leading-[0.95] tracking-[-0.035em] text-stelora-navy">
                  YOUR NEXT PROJECT?
                </p>
              </div>
              <div className="hidden md:block">
                <div
                  className="relative w-full"
                  style={{ height: "clamp(3.25rem, 8.5vw, 5.5rem)" }}
                >
                  <ClientOnly
                    fallback={
                      <p className="font-display text-[clamp(1.85rem,5.5vw,3.4rem)] font-bold leading-[0.95] tracking-[-0.035em] text-stelora-navy">
                        READY TO DISCUSS
                      </p>
                    }
                  >
                  <TechText
                    text="READY TO DISCUSS"
                    fontFamily='"Space Grotesk", sans-serif'
                    fontWeight={700}
                    fontSize={96}
                    letterSpacing={-0.035}
                    color="#1A307B"
                    accentColor="#1A307B"
                    align="left"
                    reveal="letter"
                    reach={140}
                    softness={0.65}
                    dashLength={4}
                    dashGap={2}
                    strokeWidth={1.5}
                    lineStyle="dashed"
                    specks={10}
                    selection
                    labels
                    draggable
                    sweep
                    speed={0.85}
                  />
                  </ClientOnly>
                </div>
                <div
                  className="relative w-full"
                  style={{ height: "clamp(3.25rem, 8.5vw, 5.5rem)", marginTop: "-0.15em" }}
                >
                  <ClientOnly
                    fallback={
                      <p className="font-display text-[clamp(1.85rem,5.5vw,3.4rem)] font-bold leading-[0.95] tracking-[-0.035em] text-stelora-navy">
                        YOUR NEXT PROJECT?
                      </p>
                    }
                  >
                  <TechText
                    text="YOUR NEXT PROJECT?"
                    fontFamily='"Space Grotesk", sans-serif'
                    fontWeight={700}
                    fontSize={96}
                    letterSpacing={-0.035}
                    color="#1A307B"
                    accentColor="#1A307B"
                    align="left"
                    reveal="letter"
                    reach={140}
                    softness={0.65}
                    dashLength={4}
                    dashGap={2}
                    strokeWidth={1.5}
                    lineStyle="dashed"
                    specks={10}
                    selection
                    labels
                    draggable
                    sweep
                    speed={0.85}
                  />
                  </ClientOnly>
                </div>
              </div>
            </div>
          </div>
          <a
            href={`mailto:${SITE.email}`}
            className="mt-1 shrink-0 text-stelora-navy transition-transform duration-500 hover:translate-x-1 hover:translate-y-1 sm:mt-2 md:mt-4"
            aria-label="Email Stelora Media"
          >
            <CornerArrow />
          </a>
        </div>

        {/* Columns */}
        <div className="footer-cols border-b border-stelora-line/80">
          <div className="footer-cols__cta">
            <Link
              href="/contact"
              className="btn-pill btn-pill-outline inline-flex px-6 py-3.5 text-[0.78rem] text-stelora-navy"
            >
              <span aria-hidden>↗</span>
              <span>Work with us</span>
            </Link>
          </div>

          <div className="footer-cols__grid">
            <div className="footer-col">
              <SectionSticker small>Hello</SectionSticker>
              <a
                href={`mailto:${SITE.email}`}
                className="footer-col__email"
              >
                {SITE.email}
              </a>
              <p className="footer-col__text">
                Headquarters
                <br />
                {SITE.location}
              </p>
              <p className="footer-col__text">
                Studio
                <br />
                {SITE.footerServices}
              </p>
            </div>

            <div className="footer-col">
              <SectionSticker small>Opening hours</SectionSticker>
              <p className="footer-col__text">
                Monday to Friday
                <br />
                9AM – 6PM IST
              </p>
            </div>

            <div className="footer-col">
              <SectionSticker small>Social</SectionSticker>
              <ul className="footer-col__links">
                {SOCIAL.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      {...(item.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <SectionSticker small>Other</SectionSticker>
              <ul className="footer-col__links">
                {OTHER.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bar">
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Stelora Media home">
            <Image
              src="/logo.webp"
              alt="Stelora Media"
              width={160}
              height={52}
              className="h-10 w-auto object-contain md:h-11"
            />
          </Link>

          <div className="footer-bar__copy">
            <p>All content © Stelora Media {YEAR}</p>
            <p>
              Designed and developed by{" "}
              <span className="font-semibold text-stelora-navy">Stelora Media</span>
            </p>
          </div>

          <button
            type="button"
            onClick={scrollTop}
            className="btn-pill btn-pill-outline shrink-0 px-5 py-2.5 text-[0.72rem] text-stelora-navy"
          >
            <span aria-hidden>↑</span>
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

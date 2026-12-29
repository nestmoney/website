import Image from "next/image";
import Link from "next/link";
import { Links } from "../updatable";
import DownloadBtn from "../DownloadButton";

const socials = [
  { src: "/linkedin.svg", alt: "LinkedIn", href: Links.linkedin },
  { src: "/instagram.svg", alt: "Instagram", href: Links.instagram },
  { src: "/facebook.svg", alt: "Facebook", href: Links.facebook },
];

const pages = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
];

const emails = ["support@nestmoney.in", "postcards@nestmoney.in"];

const START_YEAR = 2026;

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="links"
      className="py-20 lg:py-32 text-[12px] md:text-[14px] text-secondary-text bg-secondary">

      <div className="site-container flex flex-col">
        {/* Logo and crafted line */}
        <div className="flex flex-col items-center mb-16 md:mb-30">
          <Image
            src="/nm_logo_light.png"
            width={2000}
            height={464}
            alt="Nest Money"
            className="w-full h-auto"
          />
          <p className="flex items-center gap-2 md:text-[19px]">
            Crafted with
            <Image
              src="/heart.svg"
              width={20}
              height={20}
              alt="love"
              className="w-3 h-auto md:w-5 animate-heartbeat"
            />
            for Indian families
          </p>
        </div>

        <div className="flex flex-col gap-10">
          <div className="flex flex-col-reverse gap-10 lg:flex-row-reverse lg:items-start lg:justify-between">
            {/* Contact and links */}
            <div className="flex flex-col gap-10 sm:flex-row sm:gap-20">
              <address className="space-y-3 not-italic">
                <p className="font-semibold text-white">Contact us</p>
                {emails.map((email) => (
                  <p key={email}>
                    <a
                      href={`mailto:${email}`}
                      className="transition-colors hover:text-white"
                    >
                      {email}
                    </a>
                  </p>
                ))}
              </address>

              <nav className="space-y-3" aria-label="Footer">
                <p className="font-semibold text-white">Links</p>
                <ul className="space-y-3">
                  {pages.map((page) => (
                    <li key={page.href}>
                      <Link
                        href={page.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-white"
                      >
                        {page.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Download button and socials */}
            <div className="flex flex-col items-start w-fit gap-6">
              <DownloadBtn isFooter />
              <ul className="flex gap-6">
                {socials.map((social) => (
                  <li key={social.alt}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.alt}
                      className="block transition-colors hover:text-white">
                      <span
                        aria-hidden="true"
                        className="block size-5 bg-current"
                        style={{ mask: `url(${social.src}) center / contain no-repeat` }}
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Company name */}
          <div className="pt-8 border-t border-white/10">
            <p className="lg:text-right">
              © {START_YEAR}
              {currentYear > START_YEAR && `-${currentYear}`} Legentree Technologies Pvt Ltd
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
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

const Footer = () => {
  return (
    <footer
      id="links"
      className="bg-secondary py-20 lg:py-32 text-secondary-text text-[12px] md:text-[14px]"
    >
      <div className="site-container mx-auto flex flex-col px-[32px] md:px-[0px]">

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
              className="h-auto w-3 md:w-5 animate-heartbeat"
            />
            for Indian families
          </p>
        </div>

        {/* Everything below the logo shares the same gap */}
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">

            {/* Tagline and download button */}
            <div className="flex w-fit flex-col gap-4">
              <Image
                src="/security.png"
                width={1116}
                height={200}
                alt="India's family finance app"
                className="h-auto w-0 min-w-full"
              />
              <DownloadBtn isFooter />
            </div>

            {/* Contact and links */}
            <div className="flex flex-col gap-10 sm:flex-row">
              <address className="not-italic space-y-3">
                <p className="font-semibold text-white">Contact us</p>
                {emails.map((email) => (
                  <p key={email}>
                    <a href={`mailto:${email}`} className="transition-colors hover:text-white">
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
          </div>


          {/* Company name and socials */}
          <div className="flex flex-col-reverse items-start gap-4 md:flex-row md:items-center md:justify-between">
            <p className="transition-colors">
              © {new Date().getFullYear()} Legentree Technologies Pvt Ltd
            </p>

            <ul className="flex gap-5">
              {socials.map((social) => (
                <li key={social.alt}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.alt}
                    className="block transition-colors hover:text-white"
                  >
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

      </div>
    </footer>
  );
};

export default Footer;
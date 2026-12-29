"use client";

import { useState, useRef, useEffect, type MouseEvent as ReactMouseEvent } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";

// ids must match the section ids on the home page
const NAV_ITEMS = [
  { id: "nest", label: "Nest" },
  { id: "Offerings", label: "Offerings" },
  { id: "Savings", label: "Investments" },
  { id: "links", label: "Links" },
];

const HIDDEN_ON = ["terms", "privacy", "coins"];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const showLinks = !HIDDEN_ON.some((page) => pathname.includes(page));

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Smooth scroll if the section is on this page, otherwise let Link navigate
  const handleNavClick = (e: ReactMouseEvent, id: string) => {
    setOpen(false);
    const section = document.getElementById(id);
    if (!section) return;
    e.preventDefault();
    section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header ref={navRef} className="relative z-50 w-full">
      <nav className="site-container flex items-center justify-between py-6 text-white">

        <Link href="/" aria-label="Nest Money home">
          <Image
            src="/nm_logo_light.png"
            alt="Nest Money"
            width={1080}
            height={237}
            className="w-auto h-[40px] md:h-[48px]"
          />
        </Link>

        {showLinks && (
          <>
            <ul className="hidden space-x-10 text-[18px] md:flex">
              {NAV_ITEMS.map(({ id, label }) => (
                <li key={id}>
                  <Link
                    href={`/#${id}`}
                    onClick={(e) => handleNavClick(e, id)}
                    className="relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0
                        after:bg-current after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="md:hidden"
              onClick={() => setOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={open}
            >
              <Menu className="size-[20px]" />
            </button>
          </>
        )}
      </nav>

      {showLinks && (
        <ul
          className={`absolute left-0 top-full w-full bg-white py-6 text-[18px] text-secondary shadow-md
              transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden
              ${open ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-6 scale-95 opacity-0"}`}
        >
          {NAV_ITEMS.map(({ id, label }) => (
            <li key={id}>
              <Link
                href={`/#${id}`}
                onClick={(e) => handleNavClick(e, id)}
                className="flex justify-center py-4 transition-colors hover:bg-gray-100">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
};

export default Navbar;
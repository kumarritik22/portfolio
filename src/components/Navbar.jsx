"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import TextReveal from "./TextReveal.jsx";
import useViewTransition from "@/hooks/useViewTransition.js";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const pathname = usePathname();
  const { navigateTo } = useViewTransition();

  const handleLinkClick = (e, href) => {
    // Let new-tab / modifier clicks behave normally
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

    e.preventDefault();
    if (pathname === href) return;
    navigateTo(href);
  };

  return (
    <header className="fixed z-30 top-0 left-0 h-[8vh] w-full px-7 flex items-center justify-between font-mono text-white mix-blend-difference">
      <Link
        href="/"
        onClick={(e) => handleLinkClick(e, "/")}
        className="leftNameSide"
      >
        <TextReveal>
          <span className="block text-[0.9rem] tracking-[0.08em]">RITIK KUMAR</span>
        </TextReveal>
      </Link>

      <nav aria-label="Main navigation" className="rightLinkSide flex gap-[1.45rem]">
        {NAV_LINKS.map(({ label, href }) => {
          const isActive = pathname === href;

          return (
            <Link
              key={href}
              href={href}
              onClick={(e) => handleLinkClick(e, href)}
              aria-current={isActive ? "page" : undefined}
              className={isActive ? "underline underline-offset-4" : "hover:underline underline-offset-4"}
            >
              <TextReveal>
                <span className="block text-[0.75rem] uppercase tracking-[0.1em]">{label}</span>
              </TextReveal>
            </Link>
          );
        })}
      </nav>
    </header>
  );
};

export default Navbar;
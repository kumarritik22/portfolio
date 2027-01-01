"use client";

import { socials } from "@/data/socials.js";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SocialIcons from "./SocialIcons.jsx";
import useViewTransition from "@/hooks/useViewTransition.js";

const Footer = ({ variant = "minimal", meta }) => {

    const { pathname } = usePathname();
    const { navigateTo } = useViewTransition();

    const handleLinkCircle = (e, href) => {
        e.preventDefault();
        navigateTo(href);
    };

    const leftLabel = meta ?? `\© ${new Date().getFullYear()} Ritik Kumar`;

    const showContactCta = pathname !== "/contact";


  return (
    <div>
      
    </div>
  )
}

export default Footer

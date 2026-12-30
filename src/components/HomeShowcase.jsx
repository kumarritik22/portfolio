"use client";

import Link from "next/link";
import { useState } from "react";
import InfiniteCarousel from "./InfiniteCarousel.jsx";
import ProjectIndex from "./ProjectIndex.jsx";
import TextReveal from "./TextReveal.jsx";
import useViewTransition from "@/hooks/useViewTransition.js";


const HomeShowcase = ({ projects }) => {

    const [view, setView] = useState("gallery");

    const { navigateTo } = useViewTransition();

    const handleLinkClick = (e, href) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        navigateTo(href);
    };

    const projectCount = String(projects.length).padStart(2, "0");

  return (
    <div>
      
    </div>
  )
}

export default HomeShowcase

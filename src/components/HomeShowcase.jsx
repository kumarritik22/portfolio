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
    <main className="min-h-screen w-full flex flex-col bg-background pt-18 justify-between">
      <section className="px-7 mb-4">
          <div className="flex items-center gap-2.5 mb-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true"></span>
            <TextReveal splitBy="words" delay={0.1}>
              <span className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-muted block">Full-Stack Developer · Open to Work</span>
            </TextReveal>
          </div>

        <TextReveal splitBy="words" delay={0.1}>
          <h1 className="font-display text-[clamp(2rem,4.4vw,3.75rem)] leading-[1.02] tracking-[-0.02em] text-foreground max-w-3xl">Building calm, fast web apps — <br className="hidden sm:block" /> from <em className="italic">interfaces</em> to <em className="italic">APIs</em>.</h1>
        </TextReveal>
      </section>

      <div className="px-7 py-2.5 border-y border-border flex items-center justify-between gap-4">
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-muted hidden sm:inline">
          { view === "gallery" ? "Hover to pause · Click to explore" : "Hover to preview · Click to open" }
        </span>
        <div className="flex items-center gap-5 sm:ml-0 ml-auto" role="group" aria-label="Project view mode">
          <button 
            type="button" 
            aria-pressed={view === "gallery"} 
            onClick={() => { setView("gallery") }} className={`cursor-pointer font-mono text-[0.72rem] uppercase tracking-[0.1em] transition-colors ${view === "gallery" ? "text-foreground underline underline-offset-4 decoration-accent" : "text-muted hover:text-foreground"}`}
          >
            Gallery
          </button>

          <button 
            type="button" 
            aria-pressed={view === "index"} 
            onClick={() => { setView("index") }} className={`cursor-pointer font-mono text-[0.72rem] uppercase tracking-[0.1em] transition-colors ${view === "index" ? "text-foreground underline underline-offset-4 decoration-accent" : "text-muted hover:text-foreground"}`}
          >
            Index
          </button>
        </div>
      </div>

      <section className="w-full flex flex-1 items-center py-2 overflow-x-clip" aria-label="Selected projects">
        { view === "gallery" ? <InfiniteCarousel projects={projects} /> : <ProjectIndex projects={projects} /> }
      </section>

      <footer className="px-7 py-3 border-t border-border flex flex-wrap items-center justify-between gap-4 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-muted">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span>{projectCount} Selected Works</span>
          <a 
            href="#" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-foreground transition-colors"
          >
            GitHub ↗
          </a>
          <a 
            href="#" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-foreground transition-colors"
          >
            LinkedIn ↗
          </a>
        </div>

        <Link 
          href="/contact" 
          onClick={(e) => handleLinkClick(e, "/contact")} 
          className="text-foreground hover:text-accent transition-colors"
        >
          Get in Touch →
        </Link>
      </footer>
    </main>
  )
}

export default HomeShowcase

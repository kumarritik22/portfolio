"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import gsap, { useGSAP } from "@/libs/gsap.js";
import useViewTransition from "@/hooks/useViewTransition.js";

const ProjectIndex = ({ projects }) => {
  const { navigateTo } = useViewTransition();
  const listRef = useRef(null);
  const previewRef = useRef(null);
  const xTo = useRef(null);
  const yTo = useRef(null);
  const [hovered, setHovered] = useState(null);

  useGSAP(
    () => {
      if (!previewRef.current) return;
      xTo.current = gsap.quickTo(previewRef.current, "x", {
        duration: 0.45,
        ease: "power3.out",
      });
      yTo.current = gsap.quickTo(previewRef.current, "y", {
        duration: 0.45,
        ease: "power3.out",
      });
    },
    { scope: listRef }
  );

  const handleMouseMove = (e) => {
    xTo.current?.(e.clientX + 24);
    yTo.current?.(e.clientY - 120);
  };

  const handleRowClick = (e, href) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateTo(href);
  };

  return (
    <div
      ref={listRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHovered(null)}
      className="relative w-full px-7"
    >
      {/* Column labels */}
      <div className="hidden sm:grid grid-cols-12 gap-4 pb-3 border-b border-border font-mono text-[0.7rem] uppercase tracking-[0.1em] text-muted">
        <span className="col-span-1">No.</span>
        <span className="col-span-6">Project</span>
        <span className="col-span-3">Category</span>
        <span className="col-span-2 text-right">Year</span>
      </div>

      {/* Rows */}
      <ul className="divide-y divide-border border-b border-border">
        {projects.map((project) => {
          const isActive = hovered?.slug === project.slug;
          const isDimmed = hovered !== null && !isActive;

          return (
            <li key={project.slug}>
              <Link
                href={`/project/${project.slug}`}
                onClick={(e) => handleRowClick(e, `/project/${project.slug}`)}
                onMouseEnter={() => setHovered(project)}
                className={`group grid grid-cols-12 gap-4 items-baseline py-5 transition-opacity duration-300 ${
                  isDimmed ? "opacity-35" : "opacity-100"
                }`}
              >
                <span className="col-span-2 sm:col-span-1 font-mono text-[0.75rem] tracking-[0.08em] text-muted">
                  {project.number}
                </span>

                <span className="col-span-8 sm:col-span-6 font-display text-[clamp(1.6rem,3vw,2.6rem)] leading-none text-foreground group-hover:text-accent group-hover:italic transition-colors">
                  {project.title}
                </span>

                <span className="hidden sm:block sm:col-span-3 font-mono text-[0.72rem] uppercase tracking-[0.08em] text-muted">
                  {project.category}
                </span>

                <span className="col-span-2 font-mono text-[0.75rem] tracking-[0.08em] text-muted text-right">
                  {project.year}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Floating hover preview (desktop only) */}
      <div
        ref={previewRef}
        className={`hidden md:block fixed top-0 left-0 z-20 w-[220px] aspect-[3/4] overflow-hidden pointer-events-none border border-border bg-surface transition-opacity duration-300 ${
          hovered ? "opacity-100" : "opacity-0"
        }`}
      >
        {hovered && (
          <img
            src={hovered.coverImage}
            alt={hovered.title}
            className="h-full w-full object-cover"
          />
        )}
      </div>
    </div>
  );
};

export default ProjectIndex;
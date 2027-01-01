"use client";

import { useRef } from "react";
import TextReveal from "./TextReveal.jsx";
import gsap, { ScrollTrigger, useGSAP } from "@/libs/gsap.js";
import useViewTransition from "@/hooks/useViewTransition.js";
import Footer from "./Footer.jsx";

const ProjectPage = ({ project, nextProject }) => {
    const containerRef = useRef(null);
    const imageRef = useRef(null);

    useGSAP(() => {
        const sections = gsap.utils.toArray("section");

        gsap.to(imageRef.current, {
            clipPath: "inset(0 0 0% 0)",
            scale: 1,
            duration: 1.6,
            ease: "expo.out",
            delay: 0.7
        });

        sections.forEach((section, idx) => {
            const container = section.children[0];

            gsap.to(container, {
                rotate: 0,
                ease: "none",
                scrollTrigger: {
                    trigger: section,
                    start: "top bottom",
                    end: "top 20%",
                    scrub: true,
                },
            });

            if (idx === sections.length - 1) return;

            ScrollTrigger.create({
                trigger: section,
                start: "bottom bottom",
                end: "bottom top",
                pin: true,
                pinSpacing: false,
            });
        });
    }, { scope: containerRef, dependencies: [project.slug] });

    const { navigateTo } = useViewTransition();

    const handleClick = () => {
        navigateTo(`/project/${nextProject.slug}`);
    };

  return (
    <>
        <main ref={containerRef} className="overflow-x-clip" >
            <section className="h-screen w-full overflow-hidden bg-background">
                <div className="sectionContainer h-full w-full flex pt-18 pb-8 px-7">
                    <div className="firstSegment h-full w-[10%]">
                        <TextReveal>
                            <h3 className="font-mono text-[0.8rem] tracking-[0.08em] text-muted">{project.number}</h3>
                        </TextReveal>
                    </div>
                    <div className="secondSegment h-[88%] w-[28%]">
                        <div className="imageDiv h-full w-full overflow-hidden">
                            <img
                                ref={imageRef}
                                className="h-full w-full object-cover scale-[1.7]" 
                                src={project.coverImage}
                                style={{ clipPath: "inset(0 0 100% 0)" }}
                                alt={project.title}
                            />
                        </div>
                    </div>
                    <div className="thirdSegment h-[85%] w-[60%] pl-16 flex flex-col justify-end">
                        <div className="title">
                            <TextReveal delay={0.8} ease="power4.out" splitBy="chars">
                                <h1 className="font-display text-[clamp(2.5rem,5vw,4.75rem)] leading-[0.98] tracking-[-0.02em] text-foreground">
                                    {project.title}
                                </h1>
                            </TextReveal>
                        </div>
                        <div className="subtitle flex gap-6">
                            <TextReveal delay={0.85} splitBy="words">
                                <h3 className="font-sans text-[0.95rem] text-muted">{project.subtitle}</h3>
                            </TextReveal>
                            <TextReveal delay={0.85} splitBy="chars">
                                <span className="font-mono text-[0.8rem] tracking-[0.08em] text-muted">{project.year}</span>
                            </TextReveal>
                        </div>
                        <div className="description mt-6 w-[65%] text-balance ">
                            <TextReveal delay={0.85} splitBy="lines">
                                <p className="font-sans text-[0.9rem] leading-[1.6] text-foreground/85">{project.description}</p>
                            </TextReveal>
                        </div>
                    </div>
                </div>
            </section>
            {project.gallery.map((elem, idx) => {
                return (
                    <section key={idx} className="h-screen w-full overflow-hidden">
                        <div 
                            style={{ transformOrigin: "bottom left" }} className="sectionContainer h-full w-full rotate-30"
                        >
                            <img 
                                className="h-full w-full object-cover" 
                                src={elem}
                                alt={`${project.title} gallery image ${idx + 1}`}
                            />
                        </div>
                    </section>
                )
            })}
            <div className="relative z-10 bg-background w-full">
                <div className="py-24 flex flex-col items-center justify-center gap-3">
                    <span className="font-mono text-[0.75rem] uppercase tracking-[0.12em] text-muted">
                        Next Project
                    </span>
                    <button
                        type="button"
                        onClick={handleClick}
                        className="cursor-pointer font-display text-[clamp(2.25rem,5vw,4.25rem)] leading-none text-foreground hover:text-accent hover:italic transition-colors"
                    >
                        {nextProject.title}
                    </button>
                </div>
                <Footer variant="full" />
            </div>
        </main>
    </>
  )
};

export default ProjectPage;
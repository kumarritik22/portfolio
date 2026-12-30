"use client";

import { useRef } from "react";
import TextReveal from "./TextReveal.jsx";
import gsap, { ScrollTrigger, useGSAP } from "@/libs/gsap.js";
import useViewTransition from "@/hooks/useViewTransition.js";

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
            <section className="h-screen w-full overflow-hidden bg-white">
                <div className="sectionContainer h-full w-full flex pt-18 pb-8 px-7">
                    <div className="firstSegment h-full w-[10%]">
                        <TextReveal>
                            <h3 className="text-[1rem]">{project.number}</h3>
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
                                <h1 className="text-[2.5rem] leading-[1.1]">{project.title}</h1>
                            </TextReveal>
                        </div>
                        <div className="subtitle flex gap-6">
                            <TextReveal delay={0.85} splitBy="words">
                                <h3 className="text-[1rem]">{project.subtitle}</h3>
                            </TextReveal>
                            <TextReveal delay={0.85} splitBy="chars">
                                <span className="text-[1rem]">{project.year}</span>
                            </TextReveal>
                        </div>
                        <div className="description mt-6 w-[65%] text-balance ">
                            <TextReveal delay={0.85} splitBy="lines">
                                <p className="text-[0.85rem] leading-[1.2]">{project.description}</p>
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
            <footer className="relative z-10 bg-white h-screen w-full flex items-center justify-center gap-4">
                <span>Next Project -</span>
                <button 
                    type="button"
                    onClick={handleClick}
                    className="cursor-pointer font-mono text-[1.5rem] hover:underline"
                >
                    {nextProject.title}
                </button>
            </footer>
        </main>
    </>
  )
};

export default ProjectPage;
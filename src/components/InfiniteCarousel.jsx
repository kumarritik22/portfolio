"use client";

import { useEffect, useRef } from "react";
import CarouselCard from "./CarouselCard.jsx";
import gsap from "@/libs/gsap.js";

export const CARD_W = 200;
export const CARD_H = 260;
export const SCALE = 1.35;
const CARD_GAP = 12;
const DURATION = 15;
const TRACK_H = CARD_H * SCALE;

const InfiniteCarousel = ({ projects }) => {

    const trackRef = useRef(null);
    const tweenRef = useRef(null);

    useEffect(() => {
        const singleWidth = projects.length * (CARD_W + CARD_GAP);

        tweenRef.current = gsap.to(trackRef.current, {
            x: -singleWidth,
            ease: "none",
            duration: DURATION,
            repeat: -1,
        });

        return () => tweenRef.current?.kill();
    }, [projects]);
    
    const tripled = [...projects, ...projects, ...projects];

  return (
    <div
        style={{ padding: `${TRACK_H * 0.5}px 0 24px` }}
        className="overflow-hidden"
    >
        <div 
            ref={trackRef} 
            className="track flex items-center"
            style={{
                gap: `${CARD_GAP}px`, 
                width: "max-content",
                height: `${TRACK_H}px`
            }}
        >
            {tripled.map((project, i) => (
                <CarouselCard 
                    key={`${project.slug}-${i}`}
                    project={project}
                    onHoverStart={() => tweenRef.current?.pause()}
                    onHoverEnd={() => tweenRef.current?.play()}
                />
            ))}
        </div>
    </div>
  )
}

export default InfiniteCarousel;

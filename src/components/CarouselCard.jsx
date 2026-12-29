import { useRef } from "react";
import TextReveal from "./TextReveal.jsx";
import gsap from "@/libs/gsap.js";
import useViewTransition from "@/hooks/useViewTransition.js";
import { CARD_W } from "./InfiniteCarousel.jsx";
import { CARD_H } from "./InfiniteCarousel.jsx";
import { SCALE } from "./InfiniteCarousel.jsx";

const CarouselCard = ({ project, onHoverStart, onHoverEnd }) => {

    const cardRef = useRef(null);
    const imgRef = useRef(null);
    const numberRef = useRef(null);
    const titleRef = useRef(null);

    const onEnter = () => {
        onHoverStart?.();

        gsap.to(cardRef.current, {
            width: CARD_W * SCALE,
            height: CARD_H * SCALE,
            duration: 0.4,
            ease: "power3.out"
        });

        gsap.to(imgRef.current, {
            scale: 1,
            duration: 0.42,
            ease: "power3.out"
        });

        numberRef.current?.play();
        titleRef.current?.play();
    };

    const onLeave = () => {
        onHoverEnd?.();

        gsap.to(cardRef.current, {
            width: CARD_W,
            height: CARD_H,
            duration: 0.17,
            ease: "power3.out"
        });

        gsap.to(imgRef.current, {
            scale: 1.6,
            duration: 0.19,
            ease: "power3.out"
        });

        numberRef.current?.reverse();
        titleRef.current?.reverse();
    };

    const { navigateTo } = useViewTransition();

    const handleClick = () => {
        navigateTo(`/project/${project.slug}`);
    };

  return (
    <div
        ref={cardRef}
        className="relative"
        onClick={handleClick}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        style={{
            height: CARD_H,
            width: CARD_W,
            flexShrink: 0,
            overflow: "visible",
            cursor: "pointer",
        }}
    >
        {/* Title Panel */}
        <div
            style={{ bottom: "calc(100% + 1.5rem)" }}
            className="titlePanel absolute left-0 pointer-events-none flex flex-col gap-1"
        >
            <TextReveal 
                ref={numberRef} 
                trigger="manual" 
                splitBy="chars"
                duration="0.25"
            >
                <h3 className="text-[0.75rem] text-[#010101]">{project.number}</h3>
            </TextReveal>

            <TextReveal 
                ref={titleRef} 
                trigger="manual" 
                splitBy="words"
                duration="0.25" 
            >
                <h3 className="text-[0.75rem] text-[#010101]">{project.title}</h3>
            </TextReveal>
        </div>

        <div className="imageDiv absolute h-full w-full overflow-hidden">
            <img
                ref={imgRef}
                src={project.coverImage} 
                alt={project.title}
                style={{ transformOrigin: "center center", userSelect: "none" }}
                className="h-full w-full object-cover scale-[1.6]"
            />
        </div>
    </div>
  )
}

export default CarouselCard;

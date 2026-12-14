import gsap, { ScrollTrigger, SplitText, useGSAP } from "@/libs/gsap.js";
import { forwardRef, useRef } from "react";

const TextReveal = forwardRef((
    {
        children,
        className = "",
        trigger = "mount",
        scrollStart = "top 75%",
        splitBy = "lines",
        duration = 0.67,
        stagger = 0.085,
        delay = 0,
        ease = "power3.out",
    }, 
    ref) => {

        const wrapperRef = useRef(null);
        const splitRef = useRef(null);

        useGSAP(() => {

        }, {
            scope: wrapperRef
        });

    return (
        <div
            ref={wrapperRef}
            className={`overflow-hidden ${className}`}
        >
            { children }
        </div>
    )
});

export default TextReveal;

"use client";

import TextReveal from "@/components/TextReveal.jsx";
import { useRef } from "react";

export default function Home() {

  const triggerRef = useRef(null);

  const handleHoverEnter = () => {
    triggerRef.current?.play();
  };

  const handleHoverLeave = () => {
    triggerRef.current?.reverse();
  };

  return (
    <main className="h-[300vh] w-full bg-[#010101]">
      <div 
        onPointerEnter={handleHoverEnter}
        onPointerLeave={handleHoverLeave}
        className="h-50 w-50 bg-orange-600 m-10"
      >
      </div>
      <TextReveal
        ref={triggerRef}
        splitBy="chars" 
        trigger="manual" 
        className="text-5xl text-white"
      >
        Hello from Next.js
      </TextReveal>
    </main>
  );
}

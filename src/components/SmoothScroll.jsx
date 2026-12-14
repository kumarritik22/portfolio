"use client";

import useLenis from "@/hooks/useLenis.js";

const SmoothScroll = ({ children }) => {

    useLenis();
     
  return <>{ children }</>
}

export default SmoothScroll

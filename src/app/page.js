"use client";

import InfiniteCarousel from "@/components/InfiniteCarousel";
import { projects } from "@/data/projects";

export default function Home() {

  return (
    <main className="h-screen w-full bg-[#010101]">
      <InfiniteCarousel projects={projects} />
    </main>
  );
}

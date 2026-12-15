import TextReveal from "@/components/TextReveal.jsx";

export default function Home() {
  return (
    <main className="h-[300vh] w-full bg-[#010101]">
      <div className="h-[50%]"></div>
      <TextReveal 
        splitBy="chars" 
        trigger="scroll" 
        className="text-5xl text-white"
      >
        Hello from Next.js
      </TextReveal>
    </main>
  );
}

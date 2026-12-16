import gsap from "@/libs/gsap";

STRIP_COUNT = 7;

const createStrips = () => {
    const overlay = document.querySelector("div");
    overlay.id = "page-transition-overlay";
    overlay.style.cssText = `
        position: fixed;
        inset: 0;
        z-index: 9999;
        pointer-events: none;
        display: flex;
    `
};

const useViewTransition = () => {
  return (
    <></>
  )
}

export default useViewTransition;

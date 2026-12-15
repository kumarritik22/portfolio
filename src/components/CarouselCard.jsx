import { useRef } from "react";
import TextReveal from "./TextReveal.jsx";

const CARD_W = 200;
const CARD_H = 280;
const SCALE = 1.35;

const CarouselCard = ({ project }) => {

    const cardRef = useRef(null);
    const imgRef = useRef(null);
    const numberRef = useRef(null);
    const titleRef = useRef(null);

  return (
    <div
        ref={cardRef}
        className="relative"
        style={{
            height: CARD_H,
            width: CARD_W,
            flexShrink: 0,
            overflow: visible,
            cursor: pointer,
        }}
    >
        {/* Title Panel */}
        <div
            style={{ bottom: "calc(100% + 3rem)" }}
            className="titlePanel absolute left-0 pointer-events-none flex flex-col gap-4"
        >
            <TextReveal ref={numberRef} trigger="manual" splitBy="chars" >
                <h3 className="">{project.number}</h3>
            </TextReveal>

            <TextReveal ref={numberRef} trigger="manual" splitBy="words" >
                <h3 className="">{project.Title}</h3>
            </TextReveal>
        </div>
    </div>
  )
}

export default CarouselCard

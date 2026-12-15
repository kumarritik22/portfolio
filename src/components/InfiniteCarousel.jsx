import CarouselCard from "./CarouselCard";

const CARD_W = 200;
const CARD_H = 280;
const SCALE = 1.35;
const CARD_GAP = 1.35;
const DURATION = 25;
const TRACK_H = CARD_H * SCALE;

const InfiniteCarousel = ({ projects }) => {

    const doubled = [...projects, ...projects];

  return (
    <div className="overflow-hidden">
        <div className="track flex items-center">
            {doubled.map((project, i) => {
                <CarouselCard key={i} project={project} />
            })}
        </div>
    </div>
  )
}

export default InfiniteCarousel;

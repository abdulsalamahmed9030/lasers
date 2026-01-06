import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

import result1Before from "@/assets/gallery/result-1-before.jpg";
import result1After from "@/assets/gallery/result-1-after.jpg";
import result2Before from "@/assets/gallery/result-2-before.jpg";
import result2After from "@/assets/gallery/result-2-after.jpg";
import result3Before from "@/assets/gallery/result-3-before.jpg";
import result3After from "@/assets/gallery/result-3-after.jpg";

const results = [
  {
    id: 1,
    title: "Face Treatment",
    description: "Smooth, hair-free skin after 6 sessions",
    before: result1Before,
    after: result1After,
  },
  {
    id: 2,
    title: "Leg Treatment",
    description: "Silky smooth legs with lasting results",
    before: result2Before,
    after: result2After,
  },
  {
    id: 3,
    title: "Underarm Treatment",
    description: "No more shaving or irritation",
    before: result3Before,
    after: result3After,
  },
];

interface BeforeAfterCardProps {
  before: string;
  after: string;
  title: string;
  description: string;
}

function BeforeAfterCard({ before, after, title, description }: BeforeAfterCardProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (clientX: number, rect: DOMRect) => {
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    handleMove(e.clientX, rect);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    handleMove(e.touches[0].clientX, rect);
  };

  return (
    <div className="group">
      <div
        className="relative aspect-square rounded-2xl overflow-hidden cursor-ew-resize shadow-elegant"
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {/* After Image (Background) */}
        <img
          src={after}
          alt="After treatment"
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Before Image (Clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img
            src={before}
            alt="Before treatment"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Slider Line */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
          style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
            <ChevronLeft className="w-4 h-4 text-primary -mr-1" />
            <ChevronRight className="w-4 h-4 text-primary -ml-1" />
          </div>
        </div>

        {/* Labels */}
        <div className="absolute top-4 left-4 px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-white text-xs font-medium">
          Before
        </div>
        <div className="absolute top-4 right-4 px-3 py-1 bg-primary/80 backdrop-blur-sm rounded-full text-white text-xs font-medium">
          After
        </div>
      </div>

      <div className="mt-4 text-center">
        <h3 className="font-display text-lg font-semibold text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

export function ResultsGallery() {
  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Real Results
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            See the Transformation
          </h2>
          <p className="text-muted-foreground">
            Drag the slider to compare before and after results from our satisfied clients. 
            Experience the difference our advanced laser technology makes.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {results.map((result) => (
            <BeforeAfterCard
              key={result.id}
              before={result.before}
              after={result.after}
              title={result.title}
              description={result.description}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button asChild size="lg" className="group">
            <Link to="/client-forms">
              Start Your Transformation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

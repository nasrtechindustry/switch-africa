"use client";

import {
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";

const ARROW = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="50.438"
    height="36.032"
    style={{ fill: "#666" }}
    viewBox="0 0 50.438 36.032"
    aria-hidden
  >
    <path d="M377.5,899.986l-1.507,1.569,1.507,1.567v0.246h0.236l15.568,16.19,2.482-2.584-13.07-13.606h43.739v-3.642h-43.76l13.079-13.616-2.472-2.575-15.552,16.191H377.5v0.26Z" transform="translate(-376 -883.531)" />
  </svg>
);

type Breakpoint = { minWidth: number; items: number };

type CarouselProps = {
  className?: string;
  itemsClassName?: string;
  children: ReactNode[];
  itemsPerView?: number;
  breakpoints?: Breakpoint[];
  autoplay?: boolean;
  autoplayMs?: number;
  fade?: boolean;
  loop?: boolean;
  showNav?: boolean;
  showDots?: boolean;
};

function useItemsPerView(
  base: number,
  breakpoints: Breakpoint[] = [],
) {
  const [count, setCount] = useState(base);

  useEffect(() => {
    const sorted = [...breakpoints].sort((a, b) => a.minWidth - b.minWidth);
    const update = () => {
      let next = base;
      for (const bp of sorted) {
        if (window.innerWidth >= bp.minWidth) next = bp.items;
      }
      setCount(next);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [base, breakpoints]);

  return count;
}

export function Carousel({
  className = "",
  itemsClassName = "",
  children,
  itemsPerView = 1,
  breakpoints = [],
  autoplay = false,
  autoplayMs = 5000,
  fade = false,
  loop = true,
  showNav = true,
  showDots = true,
}: CarouselProps) {
  const slides = children;
  const perView = useItemsPerView(itemsPerView, breakpoints);
  const pageCount = Math.max(1, Math.ceil(slides.length / perView));
  const [index, setIndex] = useState(0);

  const go = useCallback(
    (dir: -1 | 1) => {
      setIndex((current) => {
        const next = current + dir;
        if (loop) {
          if (next < 0) return pageCount - 1;
          if (next >= pageCount) return 0;
          return next;
        }
        return Math.min(pageCount - 1, Math.max(0, next));
      });
    },
    [loop, pageCount],
  );

  useEffect(() => {
    setIndex((i) => Math.min(i, pageCount - 1));
  }, [pageCount]);

  useEffect(() => {
    if (!autoplay || pageCount <= 1) return;
    const id = window.setInterval(() => go(1), autoplayMs);
    return () => window.clearInterval(id);
  }, [autoplay, autoplayMs, go, pageCount]);

  const start = index * perView;
  const visible = slides.slice(start, start + perView);

  return (
    <div className={`sa-carousel owl-carousel owl-theme owl-loaded ${className}`}>
      <div className="owl-stage-outer">
        <div
          className={`owl-stage sa-carousel__stage ${fade ? "sa-carousel__stage--fade" : ""} ${itemsClassName}`}
          style={
            fade
              ? undefined
              : {
                  display: "grid",
                  gridTemplateColumns: `repeat(${perView}, minmax(0, 1fr))`,
                  gap: "30px",
                }
          }
        >
          {visible.map((child, i) => (
            <div className="owl-item active sa-carousel__item" key={`${index}-${i}`}>
              {child}
            </div>
          ))}
        </div>
      </div>

      {showNav && pageCount > 1 ? (
        <div className="owl-nav">
          <button
            type="button"
            className="owl-prev"
            aria-label="Previous"
            onClick={() => go(-1)}
          >
            {ARROW}
          </button>
          <button
            type="button"
            className="owl-next"
            aria-label="Next"
            onClick={() => go(1)}
          >
            {ARROW}
          </button>
        </div>
      ) : null}

      {showDots && pageCount > 1 ? (
        <div className="owl-dots">
          {Array.from({ length: pageCount }).map((_, i) => (
            <button
              key={i}
              type="button"
              className={`owl-dot${i === index ? " active" : ""}`}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
            >
              <span />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

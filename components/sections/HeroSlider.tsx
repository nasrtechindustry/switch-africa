"use client";

import { HERO_SLIDES } from "@/lib/site-data";
import { useEffect, useState } from "react";

const ARROW = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="50.438"
    height="36.032"
    style={{ fill: "#666" }}
    viewBox="0 0 50.438 36.032"
    aria-hidden
  >
    <path
      d="M377.5,899.986l-1.507,1.569,1.507,1.567v0.246h0.236l15.568,16.19,2.482-2.584-13.07-13.606h43.739v-3.642h-43.76l13.079-13.616-2.472-2.575-15.552,16.191H377.5v0.26Z"
      transform="translate(-376 -883.531)"
    />
  </svg>
);

export function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="main-slider">
      <div className="main-slider__section">
        <div className="main-slider__inner">
          <div className="main-slider__items js-main-slider owl-carousel owl-loaded owl-theme sa-hero-slider">
            {HERO_SLIDES.map((slide, i) => (
              <div
                key={`${slide.image}-${i}`}
                style={{ backgroundImage: `url('${slide.image}')` }}
                className={`main-slider__item sa-hero-slider__item${i === index ? " is-active" : ""}`}
                aria-hidden={i !== index}
              >
                <div className="main-slider__body contain">
                  <div className="main-slider__desc sa-hero-eyebrow">
                    {slide.eyebrow}
                  </div>
                  <h1 className="main-slider__title">
                    {slide.title}
                    <br />
                    <strong>{slide.titleStrong}</strong>
                  </h1>
                  <div className="main-slider__desc">{slide.description}</div>
                  <div className="main-slider__bot">
                    <a
                      className="main-slider__btn-consultation btn-general"
                      href="#services"
                    >
                      Our Services
                    </a>
                    <a
                      className="main-slider__btn-about-us btn-general"
                      href="#contact"
                    >
                      Contact Us
                    </a>
                  </div>
                </div>
              </div>
            ))}

            <div className="owl-nav">
              <button
                type="button"
                className="owl-prev"
                aria-label="Previous slide"
                onClick={() =>
                  setIndex(
                    (i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
                  )
                }
              >
                {ARROW}
              </button>
              <button
                type="button"
                className="owl-next"
                aria-label="Next slide"
                onClick={() => setIndex((i) => (i + 1) % HERO_SLIDES.length)}
              >
                {ARROW}
              </button>
            </div>

            <div className="owl-dots">
              {HERO_SLIDES.map((slide, i) => (
                <button
                  key={`${slide.image}-dot-${i}`}
                  type="button"
                  className={`owl-dot${i === index ? " active" : ""}`}
                  aria-label={`Slide ${i + 1}`}
                  onClick={() => setIndex(i)}
                >
                  <span />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

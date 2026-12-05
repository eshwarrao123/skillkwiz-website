"use client";

import { useState, useEffect, useCallback, type KeyboardEvent, type FocusEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  id: string;
  title: string;
  description: string;
  backgroundImage: string;
  titleAlign: "left" | "center";
}

const slides: CarouselSlide[] = [
  {
    id: "skill-assessment",
    title: "Skill Assessment",
    description: "Evaluate your knowledge with our comprehensive skill tests",
    backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
    titleAlign: "left",
  },
  {
    id: "quiz-excellence",
    title: "Quiz Excellence",
    description: "Interactive quizzes designed by industry experts",
    backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
    titleAlign: "left",
  },
  {
    id: "learning-journey",
    title: "Learning Journey",
    description: "Continuous improvement through personalized feedback",
    backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
    titleAlign: "left",
  },
  {
    id: "hiring-simplified",
    title: "Hiring Simplified",
    description: "Connect verified skills with the right opportunities",
    backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
    titleAlign: "center",
  },
];

const AUTO_ADVANCE_MS = 5000;

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();

    mediaQuery.addEventListener("change", updatePreference);
    return () => {
      mediaQuery.removeEventListener("change", updatePreference);
    };
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) {
      return;
    }

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, AUTO_ADVANCE_MS);

    return () => clearInterval(interval);
  }, [isPaused, prefersReducedMotion]);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prevSlide();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      nextSlide();
    } else if (event.key === "Home") {
      event.preventDefault();
      goToSlide(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goToSlide(slides.length - 1);
    }
  };

  const handleBlurCapture = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsPaused(false);
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="SkillKwiz Featured Highlights"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={handleBlurCapture}
      className="relative w-full overflow-hidden bg-white border-b border-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#00418d]"
    >
      <div className="relative w-full h-[400px] sm:h-[460px] md:h-[540px] lg:h-[620px] xl:h-[680px]">
        {slides.map((slide, index) => {
          const isActive = index === currentSlide;
          const isBefore = index < currentSlide;
          const HeadingTag = isActive ? "h1" : "h2";

          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}: ${slide.title}`}
              aria-hidden={!isActive}
              className={`absolute inset-0 w-full h-full transition-all duration-500 ease-in-out motion-reduce:transition-none ${
                isActive
                  ? "opacity-100 translate-x-0 z-10 pointer-events-auto"
                  : isBefore
                    ? "opacity-0 -translate-x-full motion-reduce:translate-x-0 z-0 pointer-events-none"
                    : "opacity-0 translate-x-full motion-reduce:translate-x-0 z-0 pointer-events-none"
              }`}
            >
              <div className="flex flex-col h-full max-w-7xl mx-auto pt-20 sm:pt-24 md:pt-28 pb-12 px-14 sm:px-16 md:px-20">
                {/* Slide Title */}
                <div
                  className={`shrink-0 mb-3 sm:mb-4 ${
                    slide.titleAlign === "center" ? "text-center" : "text-left"
                  }`}
                >
                  <HeadingTag className="inline-block text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight bg-gradient-to-r from-[#00418d] via-[#2563eb] to-[#eab308] bg-clip-text text-transparent">
                    {slide.title}
                  </HeadingTag>
                  <p
                    className={`mt-1.5 text-xs sm:text-sm md:text-base text-[#335f92] font-medium max-w-xl ${
                      slide.titleAlign === "center" ? "mx-auto" : ""
                    }`}
                  >
                    {slide.description}
                  </p>
                </div>

                {/* Slide Illustration */}
                <div className="relative flex-1 w-full min-h-0">
                  <Image
                    src={slide.backgroundImage}
                    alt={slide.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 1280px"
                    className="object-contain object-center"
                    priority={index === 0}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation buttons */}
      <div className="pointer-events-none absolute inset-0 max-w-7xl mx-auto z-20">
        <button
          type="button"
          onClick={prevSlide}
          className="pointer-events-auto absolute left-3 sm:left-5 md:left-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-md border border-slate-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 text-[#00418d]" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          className="pointer-events-auto absolute right-3 sm:right-5 md:right-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-md border border-slate-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 text-[#00418d]" />
        </button>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center items-center gap-2 z-20">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => goToSlide(index)}
            className={`h-2.5 rounded-full transition-all motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d] ${
              index === currentSlide
                ? "bg-[#f73e5d] w-8"
                : "bg-slate-300 hover:bg-slate-400 w-2.5"
            }`}
            aria-label={`Go to slide ${index + 1}: ${slide.title}`}
            aria-current={index === currentSlide ? "true" : undefined}
          />
        ))}
      </div>
    </section>
  );
}

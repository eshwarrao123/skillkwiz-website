"use client";

import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface Testimonial {
  id: number;
  name: string;
  title: string;
  quote: string;
  image: string;
}

// Testimonial data
const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Jennifer Cooper",
    title: "Startup Founder, TechFlow",
    quote:
      "SkillKwiz has transformed our hiring process. We've reduced our time-to-hire by 40% and improved candidate quality significantly. The detailed skill reports give us confidence in every hiring decision.",
    image: "/images/homepage/5.png",
  },
  {
    id: 2,
    name: "Michael Donovan",
    title: "HR Director, Global Systems",
    quote:
      "As an enterprise with hundreds of technical hires annually, SkillKwiz has been invaluable. Their comprehensive skill assessments and secure testing environment ensure we get accurate insights into candidate capabilities.",
    image: "/images/homepage/6.png",
  },
  {
    id: 3,
    name: "Sarah Johnson",
    title: "Talent Acquisition, InnovateTech",
    quote:
      "The flexibility of SkillKwiz's platform is what sets it apart. We can customize assessments to our specific needs, and the detailed reports help us make data-driven hiring decisions every time.",
    image: "/images/homepage/6.png",
  },
  {
    id: 4,
    name: "David Chen",
    title: "CTO, FutureTech Solutions",
    quote:
      "The technical assessments from SkillKwiz have been spot-on. We're able to quickly identify candidates with the right skills, saving our engineering team countless hours of interview time.",
    image: "/images/homepage/5.png",
  },
  {
    id: 5,
    name: "Emily Rodriguez",
    title: "Recruiting Manager, Innovate Inc",
    quote:
      "SkillKwiz has become an essential part of our hiring toolkit. The platform is intuitive, the assessments are comprehensive, and the customer support is exceptional.",
    image: "/images/homepage/7.png",
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [prefersReducedMotion, setPrefersReducedMotion] =
    useState<boolean>(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const visibleTestimonials = useMemo<Testimonial[]>(() => {
    const total = testimonials.length;
    const prevIndex = (activeIndex - 1 + total) % total;
    const nextIndex = (activeIndex + 1) % total;
    return [
      testimonials[prevIndex],
      testimonials[activeIndex],
      testimonials[nextIndex],
    ];
  }, [activeIndex]);

  const startAutoRotate = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (prefersReducedMotion) {
      return;
    }
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
  }, [prefersReducedMotion]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePref = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePref();
    mediaQuery.addEventListener("change", updatePref);
    return () => {
      mediaQuery.removeEventListener("change", updatePref);
    };
  }, []);

  useEffect(() => {
    startAutoRotate();
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [startAutoRotate]);

  const goToPrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
    startAutoRotate();
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
    startAutoRotate();
  };

  const goToSlide = (index: number) => {
    setActiveIndex(index);
    startAutoRotate();
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Client Testimonials"
      className="py-12 md:py-16 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-bold text-center mb-10 md:mb-12">
          What Our Clients Say
        </h2>

        <div className="relative">
          {/* Desktop Navigation buttons */}
          <button
            type="button"
            onClick={goToPrev}
            className="hidden md:flex items-center justify-center absolute left-0 top-1/2 -translate-y-1/2 z-30 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-[#00418d]" />
          </button>

          <button
            type="button"
            onClick={goToNext}
            className="hidden md:flex items-center justify-center absolute right-0 top-1/2 -translate-y-1/2 z-30 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-[#00418d]" />
          </button>

          {/* Testimonial carousel */}
          <div className="flex justify-center items-center gap-4 mb-6 md:mb-8 overflow-hidden px-1 sm:px-4 md:px-12">
            {visibleTestimonials.map((testimonial, index) => {
              const isCenter = index === 1;
              return (
                <div
                  key={`${testimonial.id}-${index}`}
                  className={`bg-[#00418d] rounded-lg text-white transition-colors duration-300 motion-reduce:transition-none flex flex-col justify-start overflow-hidden ${
                    isCenter
                      ? "w-full md:w-[54%] min-h-[300px] md:min-h-[350px] p-6 z-20 shadow-lg"
                      : "hidden md:flex md:w-[23%] min-h-[260px] p-4 opacity-75 z-10 shadow-md"
                  }`}
                >
                  <div className="flex flex-col items-center mb-4">
                    <div
                      className={`rounded-full overflow-hidden mb-3 border-2 border-white shrink-0 ${
                        isCenter ? "w-20 h-20" : "w-12 h-12"
                      }`}
                    >
                      <Image
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        width={isCenter ? 80 : 48}
                        height={isCenter ? 80 : 48}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3
                      className={`font-bold text-center ${
                        isCenter ? "text-lg" : "text-sm"
                      }`}
                    >
                      {testimonial.name}
                    </h3>
                    <p
                      className={`text-center ${
                        isCenter ? "text-sm" : "text-xs"
                      } text-gray-200`}
                    >
                      {testimonial.title}
                    </p>
                    <div className="flex mt-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`fill-[#f6c648] text-[#f6c648] ${
                            isCenter ? "w-4 h-4" : "w-3 h-3"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p
                    className={`text-center leading-relaxed ${
                      isCenter ? "text-sm" : "text-xs line-clamp-4"
                    }`}
                  >
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                </div>
              );
            })}
          </div>

          {/* Mobile prev/next + Pagination dots */}
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={goToPrev}
              className="md:hidden bg-slate-100 hover:bg-slate-200 rounded-full p-2 text-[#00418d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex justify-center space-x-2">
              {testimonials.map((t, index) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d] ${
                    index === activeIndex ? "bg-[#00418d]" : "bg-gray-300"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}: ${t.name}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goToNext}
              className="md:hidden bg-slate-100 hover:bg-slate-200 rounded-full p-2 text-[#00418d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

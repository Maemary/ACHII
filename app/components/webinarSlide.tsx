"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";

const SLIDES = [
  { src: "https://res.cloudinary.com/davuaeyxb/image/upload/v1797856635/achii/images/course-2027-who-can-participate.jpg", alt: "Climate Change and Public Health course poster: open to young people across Africa aged 18–35" },
  { src: "https://res.cloudinary.com/davuaeyxb/image/upload/v1797856637/achii/images/course-2027-why-it-matters.jpg", alt: "Climate Change and Public Health course poster: climate change is more than an environmental issue" },
  { src: "https://res.cloudinary.com/davuaeyxb/image/upload/v1797856638/achii/images/course-2027-health-forecast.jpg", alt: "Climate Change and Public Health course poster: climate change is affecting our health" },
  { src: "https://res.cloudinary.com/davuaeyxb/image/upload/v1795614814/END_OF_YEAR_PARTY_050426_2_zgfwmd.png", alt: "ACHII Community Connect End of Year Party flyer — Saturday 28 November 2026, 7:00 PM on Google Meet" },
  { src: "https://res.cloudinary.com/davuaeyxb/image/upload/v1792765647/achii/images/cop31-flyer-speakers.webp", alt: "Antalya COP31 webinar flyer — Which side your health dey for climate change? Speakers Dr. Henrietta Ampofo and Queen Amazundiro, 31 October, 6:00 PM WAT on Google Meet" },
  { src: "https://res.cloudinary.com/davuaeyxb/image/upload/v1787139268/WhatsApp_Image_2026-08-19_at_11.24.27_AM_iaid8k.jpg", alt: "ACHII Turns One anniversary webinar flyer — Youth Advocacy in Climate & Health, 29 August 7PM on Google Meet" },
  { src: "https://res.cloudinary.com/davuaeyxb/image/upload/v1784123995/achii/images/Jan.png", alt: "A clinician and a community member examine a seedling in dry farmland" },
  { src: "https://res.cloudinary.com/davuaeyxb/image/upload/v1784123990/achii/images/February-Webinar.jpg", alt: "Description of second image" },
  { src: "https://res.cloudinary.com/davuaeyxb/image/upload/v1784124018/achii/images/March.png", alt: "Description of third image" },
  { src: "https://res.cloudinary.com/davuaeyxb/image/upload/v1784123967/achii/images/April.png", alt: "Description of third image" },
  { src: "https://res.cloudinary.com/davuaeyxb/image/upload/v1784124026/achii/images/May.png", alt: "Description of third image" },
  { src: "https://res.cloudinary.com/davuaeyxb/image/upload/v1784123999/achii/images/June.png", alt: "Description of third image" },
];

const TRACK_SLIDES = [...SLIDES, SLIDES[0]];

const AUTOPLAY_INTERVAL = 2000;
const SWIPE_THRESHOLD = 50;
const TRANSITION_MS = 700;

export default function WebinarSlide() {
  const [index, setIndex] = useState(0);
  const [withTransition, setWithTransition] = useState(true);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const next = useCallback(() => {
    setWithTransition(true);
    setIndex((i) => i + 1);
  }, []);

  const prev = useCallback(() => {
    setWithTransition(true);
    setIndex((i) => (i === 0 ? SLIDES.length - 1 : i - 1));
  }, []);

  const goTo = useCallback((i: number) => {
    setWithTransition(true);
    setIndex(i);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      next();
    }, AUTOPLAY_INTERVAL);
    return () => clearInterval(timer);
  }, [next]);

  useEffect(() => {
    if (index === SLIDES.length) {
      const timeout = setTimeout(() => {
        setWithTransition(false);
        setIndex(0);
      }, TRANSITION_MS);
      return () => clearTimeout(timeout);
    }
  }, [index]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > SWIPE_THRESHOLD) {
      next();
    } else if (distance < -SWIPE_THRESHOLD) {
      prev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const activeDot = index % SLIDES.length;

  return (
    <div
      className="relative w-full h-full md:h-[596px] overflow-hidden bg-primary-dark touch-pan-y"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Sliding track */}
      <div
        className={`flex h-full ${
          withTransition ? "transition-transform duration-700 ease-in-out" : ""
        }`}
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {TRACK_SLIDES.map((slide, i) => (
          <div key={`${slide.src}-${i}`} className="relative w-full h-full flex-shrink-0">
            {/* Blurred, color-matched backdrop fills the letterboxed edges */}
            <Image
              src={slide.src}
              alt=""
              fill
              aria-hidden
              sizes="100vw"
              className="object-cover scale-10 blur-lg "
            />
            {/* Sharp foreground image, always fully visible, never cropped */}
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className="relative object-scale-down"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
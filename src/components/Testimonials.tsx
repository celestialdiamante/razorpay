"use client";

import React, { useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Image from "next/image";

const responsive = {
  superLargeDesktop: { breakpoint: { max: 4000, min: 3000 }, items: 5 },
  desktop: { breakpoint: { max: 3000, min: 1024 }, items: 4 },
  tablet: { breakpoint: { max: 1024, min: 640 }, items: 3 },
  mobile: { breakpoint: { max: 640, min: 0 }, items: 1 },
};

const testimonials = [
  {
    name: "Durlabh Rawat",
    title: "Founder, Barosi",
    image: "/img/1.png",
    quote:
      "Razorpay helped scale our checkout conversion — integration was super fast and support was excellent.",
  },
  {
    name: "Nikita Gujral",
    title: "Founder, AN Fashions",
    image: "/img/2.png",
    quote:
      "Payments became worry-free — payouts and reconciliation are smooth. Highly recommended.",
  },
  {
    name: "Anusree Goenka",
    title: "Co-founder, Spark Studio",
    image: "/img/3.png",
    quote:
      "We could focus on growth while Razorpay handled the payments and settlements seamlessly.",
  },
  {
    name: "Mohit Sharma",
    title: "Founder, Example Co.",
    image: "/img/4.png",
    quote:
      "Reliable APIs and great docs — integration took a few hours and we were live within a day.",
  },
  {
    name: "Anusree Goenka",
    title: "Co-founder, Spark Studio",
    image: "/img/5.png",
    quote:
      "We could focus on growth while Razorpay handled the payments and settlements seamlessly.",
  },
  {
    name: "Mohit Sharma",
    title: "Founder, Example Co.",
    image: "/img/1.png",
    quote:
      "Reliable APIs and great docs — integration took a few hours and we were live within a day.",
  },
];

export default function TestimonialCarouselFixed() {
  // Track the index of the currently hovered/flipped card
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="w-full py-12 bg-white">
      <div className="px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900">
              Razorpay grows with <span className="text-blue-700">you!</span>
            </h2>
            <div className="text-xl lg:text-2xl hidden md:block">
              1,50,000+ Businesses
            </div>
          </div>
        </div>

        <Carousel
          responsive={responsive}
          ssr
          infinite
          autoPlay
          autoPlaySpeed={5000}
          keyBoardControl
          containerClass="py-22"
          itemClass="px-4"
          showDots={false}
          removeArrowOnDeviceType={["mobile"]}
        >
          {testimonials.map((t, idx) => {
            const flipped = hoveredIndex === idx;

            // alternate vertical offset: even -> up, odd -> down (index starting 0)
            const offsetClass =
              idx % 2 === 0 ? "lg:-translate-y-6" : "lg:translate-y-6";

            return (
              <div key={idx} className={`w-full h-full ${offsetClass}`}>
                <div
                  // Set state on hover/leave
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="relative w-full h-80 lg:h-100 cursor-pointer"
                >
                  {/* inner container that rotates */}
                  <div
                    className="w-full h-full rounded-lg shadow-lg overflow-hidden"
                    style={{
                      transformStyle: "preserve-3d",
                      transition: "transform 700ms ease-in-out",
                      transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
                      willChange: "transform",
                    }}
                  >
                    {/* FRONT */}
                    <div
                      style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        // Ensure backface is always on Z=0
                        transform: "translateZ(0)",
                      }}
                      className="absolute inset-0"
                    >
                      <div className="relative w-full h-full rounded-lg overflow-hidden">
                        <Image
                          src={t.image}
                          alt={t.name}
                          fill
                          style={{ objectFit: "cover" }}
                          className="filter grayscale contrast-95"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10" />
                        <div className="absolute left-4 bottom-4 text-white">
                          <div className="text-sm font-semibold">{t.name}</div>
                          <div className="text-xs opacity-80">{t.title}</div>
                        </div>
                      </div>
                    </div>

                    {/* BACK */}
                    <div
                      style={{
                        transform: "rotateY(180deg) translateZ(0)", // Apply translateZ(0) for stability
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                      }}
                      className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-800 text-white p-6 rounded-lg"
                    >
                      <div className="flex flex-col h-full justify-between">
                        <div>
                          <div className="text-sm text-slate-300 mb-3">
                            Customer story
                          </div>
                          <p className="text-base leading-relaxed">{t.quote}</p>
                        </div>

                        <div className="mt-6">
                          <div className="text-sm font-semibold">{t.name}</div>
                          <div className="text-xs opacity-80">{t.title}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </Carousel>
      </div>
    </section>
  );
}

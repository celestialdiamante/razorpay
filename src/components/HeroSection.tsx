"use client";
import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 1,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 1,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
  },
};

const slides = [
  {
    id: 1,
    titleTop: "Effortless Banking",
    titleBottom: "for India's boldest disruptors",
    subtitle: "Powerful Automation | Smart Dashboard | Integrated Access",
    image: "/img/1.png",
    product: "/img/1-1.png",
    portrait: "/img/bg.png",
  },
  {
    id: 2,
    titleTop: "Payments Simplified",
    titleBottom: "Accept payments, grow faster",
    subtitle: "Fast onboarding | Low fees | Seamless integrations",
    image: "/img/2.png",
    product: "/img/1-4.png",
    portrait: "/img/bg.png",
  },
  {
    id: 3,
    titleTop: "Business Banking",
    titleBottom: "Banking built for scale",
    subtitle: "Automate payroll | Reconcile quickly | Get credit",
    image: "/img/3.png",
    product: "/img/1-5.png",
    portrait: "/img/bg.png",
  },
];

export default function HeroSection() {
  return (
    <section>
      <div className="container py-8 md-py-16">
        <Carousel
          responsive={responsive}
          infinite={true}
          autoPlay={true}
          autoPlaySpeed={5000}
          showDots={true}
          keyBoardControl={true}
          containerClass="carousel-container"
          itemClass="carousel-item"
        >
          {slides.map((s) => (
            <div key={s.id} className="flex-col md:flex-row lg:flex-row items-center justify-center h-[700px] lg:h-[400px] gap-8 ">
              <div className="w-full lg:w-7/12">
                <h1 className="text-2xl md:text-3xl lg:text-5xl font-medium leading-tight">
                  <span className="block text-blue-700">{s.titleTop}</span>
                  <span className="block">{s.titleBottom}</span>
                </h1>

                <p className="mt-4 text-slate-600">{s.subtitle}</p>

                <div className="mt-6 flex items-center gap-4">
                  <Button
                    size={"lg"}
                    className="bg-blue-700 text-white hover:bg-blue-800"
                  >
                    Sign Up Now &nbsp; <ArrowRight size={14} />
                  </Button>

                  <button className="text-lg hover:text-blue-700 pb-2 hover:underline">
                    Know More
                  </button>
                </div>

              </div>
              <div className=" flex justify-center items-center">
                <Image
                  src={s.image}
                  alt={`slide-${s.id}`}
                  width={360}
                  height={480}
                  className="absolute h-60 lg:h-full bottom-0 -right-10 lg:right-72 object-contain drop-shadow-xl z-0"
                />
                <Image
                  src={s.product}
                  alt={`slide-${s.id}`}
                  width={360}
                  height={480}
                  className="absolute h-80 lg:h-full bottom-0 right-10 lg:right-22 object-contain drop-shadow-xl -z-10"
                />
                <Image
                  src={s.portrait}
                  alt="founder portrait"
                  width={320}
                  height={480}
                  className="absolute lg:h-[400px] object-contain lg:object-cover bottom-0 right-0 lg:right-22 drop-shadow-xl -z-40"
                />
              </div>
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
}

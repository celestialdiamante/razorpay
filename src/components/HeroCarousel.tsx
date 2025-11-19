"use client";
import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ArrowRight } from "lucide-react";

export default function HeroCarousel() {
  const slides = [
    {
      id: 1,
      titleTop: "Effortless Banking",
      titleBottom: "for India's boldest disruptors",
      subtitle: "Powerful Automation | Smart Dashboard | Integrated Access",
      image: "/img/1.png",
      portrait: "/img/bg.webp",
    },
    {
      id: 2,
      titleTop: "Payments Simplified",
      titleBottom: "Accept payments, grow faster",
      subtitle: "Fast onboarding | Low fees | Seamless integrations",
      image: "/img/2.png",
      portrait: "/img/bg.webp",
    },
    {
      id: 3,
      titleTop: "Business Banking",
      titleBottom: "Banking built for scale",
      subtitle: "Automate payroll | Reconcile quickly | Get credit",
      image: "/img/3.png",
      portrait: "/img/bg.webp",
    },
  ];

  return (
    <Carousel className="w-full" opts={{
    align: "start",
    loop: true,
  }}>
      <CarouselContent>
        {slides.map((s) => (
          <CarouselItem key={s.id} className="w-full">
            <section className="container mx-auto">
              <div className="py-4 lg:py-8 flex items-center gap-6">
                {/* Left - text */}
                <div className="w-full lg:w-7/12">
                  <h1 className="text-4xl lg:text-5xl font-medium  leading-tight">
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

                  {/* <div className="mt-8 bg-white/70 backdrop-blur-sm rounded-xl px-4 py-3 shadow flex flex-wrap gap-2 max-w-xl">
                    {[
                      "Get recommendations",
                      "Accept Payments",
                      "Make Payouts",
                      "Start Business Banking",
                      "Get Credit",
                      "Automate Payroll",
                      "Something else?",
                    ].map((pill) => (
                      <span
                        key={pill}
                        className="text-xs font-medium px-3 py-2 rounded-full border border-slate-200"
                      >
                        {pill}
                      </span>
                    ))}
                  </div> */}

                  {/* <div className="mt-8 opacity-60 flex items-center gap-6 overflow-hidden">
                    <div className="h-8 w-20 bg-slate-200 rounded-md" />
                    <div className="h-8 w-20 bg-slate-200 rounded-md" />
                    <div className="h-8 w-20 bg-slate-200 rounded-md" />
                    <div className="h-8 w-20 bg-slate-200 rounded-md" />
                  </div> */}
                </div>

                {/* Right - visuals */}
                <div className="flex lg:flex lg:w-5/12 justify-end items-center relative h-full">

                  <div className="absolute  h-full w-full flex justify-center items-center">
                    <Image
                      src={s.image}
                      alt={`slide-${s.id}`}
                      width={360}
                      height={480}
                      className="object-contain drop-shadow-xl"
                    />
                  </div>
                   <div className="absolute -z-10 w-full h-full">
                      <Image
                        src={s.portrait}
                        alt="founder portrait"
                        width={320}
                        height={480}
                        className="object-contain drop-shadow-xl"
                      />
                    </div>
                </div>
              </div>

              {/* Optional background image (desktop) */}
              <div className="absolute inset-0 -z-10 hidden lg:block">
                <Image
                  src={s.image}
                  alt={`background-${s.id}`}
                  fill
                  style={{ objectFit: "cover" }}
                  className="opacity-0"
                />
              </div>
            </section>
          </CarouselItem>
        ))}
      </CarouselContent>

      {/* Controls (uses shadcn controls) */}
      <div className="absolute inset-x-0 top-1/2 transform -translate-y-1/2 flex justify-between px-6 pointer-events-none">
        <CarouselPrevious className="pointer-events-auto bg-white/90 rounded-full p-2 shadow hover:bg-white" />
        <CarouselNext className="pointer-events-auto bg-white/90 rounded-full p-2 shadow hover:bg-white" />
      </div>
    </Carousel>
  );
}

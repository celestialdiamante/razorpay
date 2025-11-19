"use client";
import { ArrowRight, ArrowUpRight, Earth } from "lucide-react";
import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

const CARDS = [
  {
    id: 1,
    eyebrow: "Payment Links",
    title: "Accept payments instantly: ",
    highlight: "Share links via email, text, or social.",
    icon: <Earth size={22} className="text-blue-700" />,
  },
  {
    id: 2,
    eyebrow: "Payment Pages",
    title: "Accept payments without ",
    highlight: "coding on a custom-branded store",
    icon: <Earth size={22} className="text-blue-700" />,
  },
  {
    id: 3,
    eyebrow: "Payment Buttons",
    title: "Effortlessly add a Pay Now ",
    highlight: "button without any coding knowledge",
    icon: <Earth size={22} className="text-blue-700" />,
  },

  {
    id: 4,
    eyebrow: "Payment Buttons",
    title: "Add a Pay Now",
    highlight: "No coding required",
    icon: <Earth size={22} className="text-blue-700" />,
  },

  {
    id: 5,
    eyebrow: "Payment Buttons",
    title: "Add a Pay Now",
    highlight: "No coding required",
    icon: <Earth size={22} className="text-blue-700" />,
  },

  {
    id: 6,
    eyebrow: "Payment Buttons",
    title: "Add a Pay Now",
    highlight: "No coding required",
    icon: <Earth size={22} className="text-blue-700" />,
  },
];

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3,
  },
  tablet: {
    breakpoint: { max: 1024, min: 640 },
    items: 2,
  },
  mobile: {
    breakpoint: { max: 640, min: 0 },
    items: 1,
  },
};

export default function NotDeveloper() {
  return (
    <section className="bg-[#f1f5fa] py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="container px-4 ">
        <div className="mb-8">
          <p className="text-sm lg:text-lg text-slate-500">
            &lt;what html?&gt;
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-snug">
            <span className="text-emerald-600">Not a developer?</span>
            <br />
            Our No-Code products have you covered
          </h2>
        </div>

        <Carousel
          responsive={responsive}
          ssr
          infinite={false}
          keyBoardControl
          showDots={false}
          removeArrowOnDeviceType={["mobile"]}
          containerClass="carousel-container"
          itemClass="carousel-item px-4 py-4"
        >
          {CARDS.map((c) => (
            <div
              key={c.id}
              className="bg-white rounded-sm p-6 drop-shadow-lg h-full flex flex-col justify-between space-y-6"
            >
              <div>
                <div className="text-sm lg:text-lg text-slate-500 flex justify-between">
                  {c.eyebrow}
                  {c.icon}
                </div>
                <h3 className="mt-3 text-xl lg:text-2xl font-semibold text-slate-900 leading-snug">
                  {c.title}
                  <div className="text-blue-600">{c.highlight}</div>
                </h3>
              </div>

              <div className="mt-6 flex items-center gap-4">
                <button className="text-lg text-blue-700 hover:underline-blue-700 pb-2 hover:underline flex items-center">
                  Sign Up &nbsp; <ArrowRight size={14} />
                </button>

                <button className="text-lg text-blue-700 hover:underline-blue-700 pb-2 hover:underline flex items-center">
                  Know More  &nbsp; <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
}

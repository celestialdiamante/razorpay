import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function FeatureCards() {
  return (
    <section className="bg-[#f1f5fa] py-12">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Heading */}
        <h2 className="text-2xl lg:text-5xl font-medium text-slate-900 mb-12">
          We have innovated at every instance, creating a disruption.
        </h2>

        {/* Cards grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pb-12">
          {/* Large left card */}
          <div
            className="lg:col-span-9 bg-white rounded-sm shadow-sm p-8 border border-transparent"
            aria-labelledby="feature-title"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm lg:text-xl font-medium text-slate-500 mb-4">
                  MoneySaver Export Account
                </div>

                <h3
                  id="feature-title"
                  className="text-3xl lg:text-5xl font-medium leading-snug"
                >
                  <span className="text-blue-700">
                    Open a virtual account in 200+ countries,
                  </span>
                  <span>
                    {" "}
                    save up to 50% on international bank transfer charges.
                  </span>
                  <span>Receive ACH/SWIFT/SEPA/BACS payments</span>
                </h3>

                <p className="mt-8 text-lg text-slate-500">
                  Receive international wire transfers with ease with a smart
                  account
                </p>

                <div className="mt-8 flex items-center gap-4">
                  <Button
                    size={"lg"}
                    className="bg-blue-700 text-white hover:bg-blue-800"
                  >
                    Sign Up &nbsp; <ArrowRight size={14} />
                  </Button>

                  <button className="text-lg hover:text-blue-700 pb-2 hover:underline">
                    Know More
                  </button>
                </div>
              </div>

              {/* optional globe icon on top-right (small) */}
              <div className="hidden md:flex items-start ml-6">
                <div
                  className="p-2 rounded-full bg-slate-100 text-slate-600"
                  aria-hidden
                >
                  🌐
                </div>
              </div>
            </div>
          </div>

          {/* Narrow right card */}
          <div className="lg:col-span-3 h-full">
            <div className="bg-white rounded-sm shadow-lg p-6 border border-transparent flex flex-col justify-between h-full">
              <div>
                <div className="text-sm lg:text-xl font-medium text-slate-500 mb-4">
                  Turbo UPI
                </div>

                <h4 className="text-2xl font-semibold leading-snug">
                  <span className="text-blue-700">
                    Experience a 5X faster checkout,
                  </span>
                  <span className="block">
                    achieve a 10% success rate boost, all without any
                    redirections to UPI apps.
                  </span>
                </h4>
              </div>

              <div>
                <p className="my-8 text-lg text-slate-500">
                  Get India&apos;s fastest one-step UPI payment solution for
                  businesses
                </p>
                <div className="flex gap-3 items-center">
                  <Button
                    size={"lg"}
                    className="bg-blue-700 text-white hover:bg-blue-800"
                  >
                    Sign Up &nbsp; <ArrowRight size={14} />
                  </Button>

                    <button className="text-lg hover:text-blue-700 pb-2 hover:underline">
                    Know More
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

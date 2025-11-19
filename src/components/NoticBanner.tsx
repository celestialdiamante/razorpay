import React from "react";
import { Button } from "./ui/button";
import Image from "next/image";

export default function NoticBanner() {
  return (
    <section className="bg-[url('/img/notice.png')] bg-no-repeat bg-left bg-contain h-[50   px] w-full bg-[#f1f5fa]">
      <div className=" container flex items-center justify-between py-2">
        <h3 className="text-sm lg:text-xl">
          Accept <span className="text-blue-700">International Payments</span>
        </h3>
        <div className="flex items-center gap-x-2">
          <p className="text-xs lg:text-lg">
            Global cards, Apple Pay, bank transfers. Low fees, local support.
          </p>
          <Button
            size={"sm"}
            className="text-xs bg-white text-blue-700 hover:text-slate-800 shadow-md"
          >
            Sign Up Now
          </Button>
        </div>
        <Image src={"/img/notice-1.png"} alt="close" width={150} height={35} className="cursor-pointer hidden md:block"/>
      </div>
    </section>
  );
}

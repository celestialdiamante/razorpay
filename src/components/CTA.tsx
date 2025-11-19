import React from 'react'
import { Button } from './ui/button'
import { ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <div className="bg-[#f1f5fa] py-12 lg:py-16">
      <div className="container mx-auto ">
        <div className="">
          <div>
            <h3 className="text-3xl lg:text-5xl font-semibold leading-snug">
             Supercharge your business <br />
              with Razorpay
            </h3>
          </div>
          <div className="mt-16">
            <Button
              size={"lg"}
              className="text-lg  bg-blue-700 text-white hover:bg-blue-800 shadow-md"
            >
             Sign Up Now &nbsp; <ArrowRight size={14} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

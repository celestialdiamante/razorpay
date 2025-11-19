'use client';

import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import Image from 'next/image';

const responsive3 = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 8
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 8
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 6
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 4
  }
};


const carouselImages = [
  "/clients/apollo.png",
  "/clients/ather.png",
  "/clients/bmw.png",
  "/clients/bookmyshow.png",
  "/clients/cleartax.png",
  "/clients/curefit.png",
  "/clients/goibibo.png",
  "/clients/niit.png",
  "/clients/nykaa.png",
  "/clients/paisa.png",
  "/clients/swiggy.png",
  "/clients/unacademy.png",
  "/clients/urben.png",
  "/clients/zerodha.png",
  "/clients/zoho.png"
];

export default function HeroClients ()  {
  return (
    <section>
        <div className="container mt-4">
          <Carousel
            responsive={responsive3}
            autoPlaySpeed={800}
            autoPlay={true}
            keyBoardControl={true}
            showDots={false}
            infinite={true}
            arrows={false}
          >
            {carouselImages.map((image, index) => (
              <div key={index} className="px-5">
                <Image src={image} className=" aspect-video object-contain filter grayscale contrast-95 hover:grayscale-0" alt="Client logo" height={350} width={700} />
              </div>
            ))}
          </Carousel>
        </div>
    </section>
  );
}
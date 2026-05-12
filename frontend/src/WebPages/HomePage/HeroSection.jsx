import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import React from "react";
import Slider from "react-slick";

export default function HeroSection() {
  const scroller = [
    {
      id: 1,
      src: "image.png",
      offer: "50% OFF",
    },
    {
      id: 2,
      src: "image.png",
      offer: "Buy 1 Get 1",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: false,
  };

  return (
    <div className="w-full md:p-8 px-4 py-2 bg-amber-100">
      <Slider {...settings}>
        {scroller.map((item) => (
          <div key={item.id}>
            <div className="flex items-center justify-between gap-4">
              <img
                src={item.src}
                alt="Offer"
                className="w-1/2 md:h-80 h-60 object-contain rounded-xl"
              />

              <div className="w-1/2 flex flex-col items-center text-center">
                <p className="md:text-xl text-lg font-semibold">
                  Today's Deal
                </p>

                <p className="md:text-2xl text-lg font-bold">
                  Get the Offer of {item.offer}
                </p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
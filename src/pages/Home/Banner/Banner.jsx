import React from "react";
import Slider from "react-slick";

import Banner1 from "../../../assets/bannerpic1.jpg";
import Banner2 from "../../../assets/bannerpic2.jpg";
import Banner3 from "../../../assets/bannerpic3.webp";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Banner = () => {
  const banners = [Banner1, Banner2, Banner3];

  const settings = {
    dots: true,
    infinite: true,
    speed: 300,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: true,
    pauseOnHover: true,
    fade: true,
    adaptiveHeight: true,
  };

  return (
    <section className="relative w-full min-h-[400px] sm:min-h-[500px] md:min-h-[600px] lg:h-screen">
      <Slider {...settings} className="h-full">
        {banners.map((img, index) => (
          <div
            key={index}
            className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-screen"
          >
            <img
              src={img}
              alt={`Banner ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/40"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-12 py-12 sm:py-20">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white drop-shadow-lg leading-tight">
                Iraji Doctors Properties
              </h1>
              <p className="text-base sm:text-lg md:text-xl font-medium text-white max-w-3xl mx-auto drop-shadow-md mt-4">
                Find the best residential and commercial properties in Dhaka and nearby areas.
              </p>
              <button
                onClick={() => console.log("Explore Listings clicked")}
                className="bg-indigo-700 hover:bg-indigo-800 text-white transition px-6 sm:px-10 py-3 sm:py-4 rounded-md font-semibold shadow-lg text-base sm:text-lg md:text-xl mt-6"
              >
                Explore Listings
              </button>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default Banner;

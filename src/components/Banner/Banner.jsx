import React from "react";
import ImageSlider from "../ImageSlider/ImageSlider";

const Banner = () => {
  return (
    <div className="hero bg-base-200 lg:min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse gap-5">
        <div className="App w-full max-w-xs md:max-w-sm rounded-lg shadow-2xl">
          <ImageSlider interval={2000}></ImageSlider>
        </div>
        <div className="mx-5">
          <h1 className="lg:text-5xl text-3xl font-medium font-stretch-75%">
            Books to freshen up
            <br /> your bookshelf{" "}
          </h1>

          <button className="my-7 btn border-2 rounded-lg px-4 py-6 lg:px-6 lg:py-8 text-2xl lg:text-2xl bg-green-500 hover:bg-emerald-950">
            View The List
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;

import React from "react";
import bannerimage from '../../assets/books.jpg'

const Banner = () => {
  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse gap-5">
        <img
          src={bannerimage}
          className="max-w-sm rounded-lg shadow-2xl"
        />
        <div className="mx-5">
          <h1 className="text-5xl font-medium font-stretch-75%">Books to freshen up<br /> your bookshelf </h1>
          
          <button className="my-7 btn border-2 rounded-lg lg:px-6 lg:py-8 text-2xl bg-green-500 hover:bg-emerald-950">View The List</button>
        </div>
      </div>
    </div>
  );
};

export default Banner;

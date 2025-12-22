import React from "react";

const Book = ({ book }) => {
  const { image, bookName, author, category, tags=[], rating } = book;
  return (
    <div className="card bg-base-100 w-96 shadow-lg hover:bg-gray-700">
      <figure className="rounded-2xl">
        <img src={image} alt="Book Image" className="w-45 h-60" />
      </figure>
      <div className="card-body">
        <div className="flex justify-evenly">
          {
            tags.map((tag, index) => (
                <div key={index} className="">
                    <button className="btn btn-md text-md rounded-lg hover:bg-gray-300 hover:text-black">{tag}
                    </button>
                </div>
            ))
          }
        </div>
        <h2 className="card-title">{bookName}</h2>
        <div className="justify-start">By: {author}</div>
        <div className="card-actions justify-between">
          <div className="badge badge-outline">{category}</div>
          <div className="">{rating}</div>
        </div>
      </div>
    </div>
  );
};

export default Book;

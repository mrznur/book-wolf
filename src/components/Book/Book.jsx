import React from "react";
import { Link } from "react-router-dom";

const Book = ({ book }) => {
  const {
    totalPages,
    bookId,
    image,
    bookName,
    author,
    category,
    tags = [],
    rating,
  } = book;
  return (
    <Link to={`/books/${bookId}`}>
      <div className="mx-auto card bg-base-100 w-full h-full max-w-sm md:max-w-md shadow-xl hover:bg-gray-700">
        <figure className="rounded-2xl">
          <img
            src={image}
            alt="Book Image"
            className="w-50 h-75 object-cover rounded-md"
          />
        </figure>
        <div className="card-body">
          <div className="flex justify-evenly">
            {tags.map((tag, index) => (
              <div key={index} className="">
                <button className="btn btn-md text-md rounded-lg hover:bg-gray-300 hover:text-black">
                  #{tag}
                </button>
              </div>
            ))}
          </div>
          <h2 className="card-title justify-center">{bookName}</h2>
          <div className="">By: {author}</div>
          <div className="divider"></div>
          <div className="card-actions justify-between">
            <div className="">{category}</div>
            <div className="flex gap-1 items-center">
              <div className="">{rating}</div>
              <i class="fa-regular fa-star"></i>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;

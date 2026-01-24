import React from "react";
import { useLoaderData, useParams } from "react-router-dom";
import { addToStoredReadList } from "../../utility/addToDB";

const BookDetail = () => {
  const { bookId } = useParams();
  const data = useLoaderData();
  const id = parseInt(bookId);
  const book = data.find((book) => book.bookId === id);
  const handleMarkAsRead = (id) => {
    addToStoredReadList(id);
  };

  const { bookId: currentBookId, image } = book;
  return (
    <div>
      <img className="w-100" src={image} alt="" />
      <br />
      <button onClick={() => handleMarkAsRead(bookId)} class="btn btn-accent mr-5">Mark as Read</button>
      <button class="btn btn-accent btn-outline">Add to WishList</button>
    </div>
  );
};

export default BookDetail;

import React, { useEffect, useState } from "react";
import Book from "../Book/Book";
const Books = () => {
  const [books, setBooks] = useState([]);
  useEffect(() => {
    fetch("./booksData.json")
      .then((res) => res.json())
      .then((data) => setBooks(data));
  }, []);
  return (
    <div className="my-5 text-center items-center">
      <h1 className="text-2xl lg:text-4xl font-bold text-center">Books</h1>
      <div className="mt-3 lg:mt-6">
        <hr />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-6 gap-y-5">
        {books.map((book) => (
          <Book book={book} key={book.bookId}></Book>
        ))}
      </div>
    </div>
  );
};

export default Books;

import React, { useState, useEffect } from "react";
import "../../../ImageSlider.css";

const ImageSlider = ({ interval = 3000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [randomBooks, setRandomBooks] = useState([]);


  const getRandomBooks = async () => {
    try {

      const response = await fetch('/booksData.json');
      const booksData = await response.json();
      
      const numberOfBooks = Math.floor(Math.random() * 2) + 10;
      const shuffled = booksData.sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, numberOfBooks);
      
      setRandomBooks(selected);
    } catch (error) {
      console.error('Error fetching books data:', error);
    }
  };

  useEffect(() => {
    getRandomBooks();
  }, []);

  useEffect(() => {

    if (randomBooks.length === 0) return;

    const timer = setInterval(() => {

      setCurrentIndex((prevIndex) => (prevIndex + 1) % randomBooks.length);
    }, interval);


    return () => clearInterval(timer);
  }, [interval, randomBooks.length]);

  return (
    <div className="slider-container">
      {randomBooks.map((book, index) => (
        <img
          key={book.bookId}
          src={book.image}
          alt={book.bookName}

          className={`slide-image ${index === currentIndex ? "active" : ""}`}
        />
      ))}
    </div>
  );
};

export default ImageSlider;

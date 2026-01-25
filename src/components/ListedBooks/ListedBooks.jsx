import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { getStoredReadList } from "../../utility/addToDB";
import Book from "../Book/Book";

const ListedBooks = () => {
  const [readList, setReadList] = useState([]);
  const allBooks = useLoaderData();
  useEffect(() => {
    const storedReadList = getStoredReadList();
    const storedReadListInt = storedReadList.map((id) => parseInt(id));
    const readBookList = allBooks.filter((book) =>
      storedReadListInt.includes(book.bookId),
    );
    setReadList(readBookList);
  }, []);
  return (
    <div>
      <h3 className="text-2xl mx-2 my-2">Listed Books</h3>

      <div className="dropdown my-2">
        <div tabIndex={0} role="button" className="btn m-1 text-xl my-2">
          Sort By
        </div>
        <ul
          tabIndex="-1"
          className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
        >
          <li>
            <a>Item 1</a>
          </li>
          <li>
            <a>Item 2</a>
          </li>
        </ul>
      </div>
      <Tabs>
        <TabList>
          <Tab><p className="lg:text-xl font-semibold">Read List</p></Tab>
          <Tab><p className="lg:text-xl font-semibold">Wish List</p></Tab>
        </TabList>

        <TabPanel className="text-2xl">
          <h2 className="lg:text-2xl mx-2 justify-center items-center">
            Books I read
            <hr className="lg:mr-279 text-gray-500 my-2" />
            {readList.map((book) => (
              <Book key={book.bookId} book={book}></Book>
            ))}
          </h2>
        </TabPanel>
        <TabPanel className="text-2xl">
          <h2>My Wish List</h2>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ListedBooks;

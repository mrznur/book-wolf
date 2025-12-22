import React from "react";
import { Navbar } from "../../Navbar/Navbar";
import Footer from "../Footer/Footer";
import { Outlet } from "react-router-dom";
import ErrorPage from "../ErrorPage/ErrorPage";
import Banner from "../Banner/Banner";

const Root = () => {
  return (
    <div className="lg:max-w-7xl mx-auto">
      <Navbar></Navbar>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
};

export default Root;

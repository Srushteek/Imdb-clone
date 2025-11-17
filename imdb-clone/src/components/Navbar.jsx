import React from "react";
import Logo from "../assets/MovieLogo.jpg";
import { Link } from "react-router";
export const Navbar = () => {
  return (
    <div className="flex boder space-x-8 items-center pl-3 pr-4">
      <img className="w-[50px]" src={Logo} alt="" />
      <Link className="text-blue-500 text-3xl font-bold" to="/">
        Movies
      </Link>
      <Link to="/watchlist" className="text-blue-500 text-3xl font-bold">
        Watchlist
      </Link>
    </div>
  );
};

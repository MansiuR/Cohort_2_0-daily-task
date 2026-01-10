import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="flex justify-between py-6 px-5 font-bold bg-slate-400 mb-6">
      <h2>NavBar</h2>
      <input type="text"></input>
      <div className="flex gap-9">
        <NavLink
          to="/"
          style={({ isActive }) => ({
            color: isActive ? "red" : "black",
          })}
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          style={({ isActive }) => ({
            color: isActive ? "red" : "black",
          })}
        >
          About
        </NavLink>
        <NavLink
          to="/product"
          style={({ isActive }) => ({
            color: isActive ? "red" : "black",
          })}
        >
          Product
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;

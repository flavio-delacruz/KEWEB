import React from "react";
import { NavLink } from "react-router-dom";
import { FaHome, FaGamepad, FaHeart, FaVideo, FaCompass } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const links = [
    { name: "Inicio", icon: <FaHome size={24} />, path: "/" },
    { name: "Videos", icon: <FaVideo size={24} />, path: "/games" },
  ];

  return (
    <nav className="bottom-navbar">
      {links.map((link) => (
        <NavLink
          key={link.name}
          to={link.path}
          className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
        >
          <div className="icon">{link.icon}</div>
          <span className="label">{link.name}</span>
        </NavLink>
      ))}
    </nav>
  );
};

export default Navbar;




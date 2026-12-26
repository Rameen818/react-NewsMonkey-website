import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

export default function NewsBar() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light",
  );

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const handleToggle = (e) => {
    setTheme(e.target.checked ? "dark" : "light");
  };

  // Mobile par link click karne se menu band karne ke liye
  const closeMobileMenu = () => {
    const toggle = document.getElementById("navbar-1-toggle");
    if (toggle) toggle.checked = false;
  };

  // Modern Black & Blue Link Animation (Hover lift + Center-out Underline + Active Glow)
  const activeStyle = ({ isActive }) =>
    `relative px-3.5 py-2 rounded-lg font-semibold tracking-wide transition-all duration-300 ease-out
     after:content-[''] after:absolute after:bottom-1 after:left-1/2 after:-translate-x-1/2
     after:h-[2.5px] after:rounded-full after:bg-linear-to-r after:from-blue-600 after:to-cyan-400
     after:transition-all after:duration-300 after:ease-out
     ${
       isActive
         ? "!bg-blue-600/15 !text-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.2)] after:w-3/4"
         : "hover:!bg-blue-500/10 hover:text-blue-500 hover:-translate-y-0.5 after:w-0 hover:after:w-3/4"
     }`;

  return (
    <div className="sticky top-0 z-50 w-full">
      {/* Main Navbar */}
      <div
        className={`navbar backdrop-blur-xl border-b px-4 lg:px-8 relative z-30 transition-all duration-300 ${
          theme === "dark"
            ? "bg-black/90 border-blue-500/25 text-gray-100 shadow-[0_4px_25px_rgba(37,99,235,0.12)]"
            : "bg-white/90 border-blue-200/80 text-slate-900 shadow-sm"
        }`}
      >
        {/* Left: Mobile Menu Button & Brand Logo */}
        <div className="navbar-start">
          <label
            htmlFor="navbar-1-toggle"
            className="btn btn-ghost btn-circle lg:hidden mr-1 text-blue-500 hover:bg-blue-500/15"
          >
            <svg
              aria-label="Menu"
              xmlns="http://w3.org"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </label>

          <NavLink
            to="/"
            className="group flex items-center gap-2.5 text-xl font-extrabold tracking-tight"
          >
            <span className="bg-linear-to-tr from-blue-700 to-blue-500 text-white px-2.5 py-1 rounded-xl text-base shadow-md shadow-blue-600/30 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3">
              NM
            </span>
            <span className="transition-colors duration-300">
              News<span className="text-blue-500">Monkey</span>
            </span>
          </NavLink>
        </div>

        {/* Center: Desktop Menu */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-1.5">
            <li>
              <NavLink to="/" className={activeStyle}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/Business" className={activeStyle}>
                Business
              </NavLink>
            </li>
            <li>
              <NavLink to="/Technology" className={activeStyle}>
                Technology
              </NavLink>
            </li>
            <li>
              <NavLink to="/Sports" className={activeStyle}>
                Sports
              </NavLink>
            </li>
            <li>
              <NavLink to="/Science" className={activeStyle}>
                Science
              </NavLink>
            </li>
            <li>
              <NavLink to="/General" className={activeStyle}>
                General
              </NavLink>
            </li>
            <li>
              <NavLink to="/Entertainment" className={activeStyle}>
                Entertainment
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Right: Theme Controller (Sun / Moon) */}
        <div className="navbar-end">
          <label
            className={`swap swap-rotate btn btn-ghost btn-circle border transition-all duration-300 ${
              theme === "dark"
                ? "border-blue-500/30 bg-blue-950/40 hover:bg-blue-900/50"
                : "border-blue-200 bg-blue-50/60 hover:bg-blue-100"
            }`}
            title="Toggle Theme"
          >
            <input
              type="checkbox"
              onChange={handleToggle}
              checked={theme === "dark"}
            />

            {/* Sun Icon (Light Mode) */}
            <svg
              className="swap-off h-5 w-5 fill-current text-blue-600"
              xmlns="http://w3.org"
              viewBox="0 0 24 24"
            >
              <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
            </svg>

            {/* Moon Icon (Dark Mode) */}
            <svg
              className="swap-on h-5 w-5 fill-current text-blue-400"
              xmlns="http://w3.org"
              viewBox="0 0 24 24"
            >
              <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
            </svg>
          </label>
        </div>
      </div>

      {/* Hidden Checkbox for Mobile Toggle */}
      <input id="navbar-1-toggle" className="peer hidden" type="checkbox" />

      {/* Transparent Overlay */}
      <label
        htmlFor="navbar-1-toggle"
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px] hidden max-lg:peer-checked:block z-10"
      ></label>

      {/* Smooth Mobile Floating Dropdown Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full border-b shadow-2xl z-20 overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0 pointer-events-none peer-checked:max-h-96 peer-checked:opacity-100 peer-checked:pointer-events-auto ${
          theme === "dark"
            ? "bg-black/95 border-blue-500/30 text-gray-100"
            : "bg-white/95 border-blue-200 text-slate-900"
        }`}
      >
        <ul className="menu menu-vertical px-4 py-3 gap-1.5">
          <li>
            <NavLink to="/" onClick={closeMobileMenu} className={activeStyle}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/Business" onClick={closeMobileMenu} className={activeStyle}>
              Business
            </NavLink>
          </li>
          <li>
            <NavLink to="/Technology" onClick={closeMobileMenu} className={activeStyle}>
              Technology
            </NavLink>
          </li>
          <li>
            <NavLink to="/Sports" onClick={closeMobileMenu} className={activeStyle}>
              Sports
            </NavLink>
          </li>
          <li>
            <NavLink to="/Science" onClick={closeMobileMenu} className={activeStyle}>
              Science
            </NavLink>
          </li>
          <li>
            <NavLink to="/General" onClick={closeMobileMenu} className={activeStyle}>
              General
            </NavLink>
          </li>
          <li>
            <NavLink to="/Entertainment" onClick={closeMobileMenu} className={activeStyle}>
              Entertainment
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
}

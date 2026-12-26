// import React from "react";

import { Link } from "react-router-dom"; //link ko define kia giya hn jb file ma lgna ho to

export default function Hhero(props) {
  return (
    <div>
      {/* bg-base-100 aur text-base-content har theme ke mutabiq auto-adjust honge */}
      <div className="navbar bg-base-100 text-base-content shadow-sm border-b border-base-content/10">
        <div className="flex-1">
          <nav className="flex gap-5 items-center">
            {/* text-primary har theme ka main accent color lega */}
            <Link to="/" className="btn btn-ghost text-xl text-primary font-bold">
              DaisyUI
            </Link>

            <Link to="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <Link to="/about" className="hover:text-primary transition-colors">
              About
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          {/* Dark/Synthwave Swap Toggle */}
          <label className="swap swap-rotate btn btn-ghost btn-circle">
            <input
              type="checkbox"
              className="theme-controller"
              value="synthwave"
              onClick={props.toogleMode}
            />

            {/* sun icon */}
            <svg
              className="swap-off h-6 w-6 fill-current"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
            </svg>

            {/* moon icon */}
            <svg
              className="swap-on h-6 w-6 fill-current"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
            </svg>
          </label>

          {/* Theme Dropdown */}
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost m-1">
              Theme
              <svg
                width="12px"
                height="12px"
                className="inline-block h-2 w-2 fill-current opacity-60"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 2048 2048"
              >
                <path d="M1799 349l242 241-1017 1017L7 590l242-241 775 775 775-775z"></path>
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="dropdown-content bg-base-200 text-base-content rounded-box z-10 w-52 p-2 shadow-2xl border border-base-content/10"
            >
              {[
                { label: "Light", value: "light" },
                { label: "Retro", value: "retro" },
                { label: "Cyberpunk", value: "cyberpunk" },
                { label: "Valentine", value: "valentine" },
                { label: "Cupcake", value: "cupcake" },
                { label: "Bumblebee", value: "bumblebee" },
                { label: "Emerald", value: "emerald" },
                { label: "Luxury", value: "luxury" },
                { label: "Aqua", value: "aqua" },
              ].map((t) => (
                <li key={t.value}>
                  <input
                    type="radio"
                    name="theme-dropdown"
                    className="theme-controller w-full btn btn-sm btn-block btn-ghost justify-start"
                    aria-label={t.label}
                    value={t.value}
                    onChange={() => props.changeTheme && props.changeTheme(t.value)}
                  />
                </li>
              ))}
            </ul>
          </div>

          {/* Search Input: Theme ke primary color ka border aur shadow glow */}
          <input
            type="text"
            placeholder="Search"
            className="input bg-base-200/60 text-base-content placeholder:text-base-content/50 w-24 md:w-auto border border-base-content/20 rounded-md px-3 py-2 transition-all duration-200 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/20 focus:shadow-md"
          />

          {/* Avatar Dropdown */}
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full ring-1 ring-base-content/20">
                <img
                  alt="Tailwind CSS Navbar component"
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                />
              </div>
            </div>
            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content bg-base-200 text-base-content rounded-box z-10 mt-3 w-52 p-2 shadow-lg border border-base-content/10"
            >
              <li>
                <a className="justify-between">
                  Profile
                  <span className="badge badge-primary">New</span>
                </a>
              </li>
              <li>
                <a>Settings</a>
              </li>
              <li>
                <a>Logout</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}


import PropTypes from "prop-types";

// props ko yhn define kia giya hn
export default function Navbar(props) {
return (
  <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`} >
    {/* ya literal is liye taky variable bhi a jye or js bhi  */}
    <div className="container-fluid">
      <a className="navbar-brand" href="/">
        {/* javascript hn is lia {} in brackets ma likha hn */}
        {props.title}
      </a>
      <button
        className="navbar-toggler"
        type="z"
        data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <ul className="navbar-nav me-auto mb-2 mb-lg-0 ">
          <li className="nav-item ">
            <a className="nav-link active " aria-current="page" href="/">
              Home
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="/">
              {props.aboutText}
            </a>
          </li>
        </ul>
        {/* <form className="d-flex" role="search">
          <input
            className="form-control me-2"
            type="search"
            placeholder="Search"
            aria-label="Search"
          />
          <button className="btn btn-primary" type="submit">
            Search
          </button>
        </form> */}

        {/* //ya akaly nhi aye ga pichly wly ky saat - ya likh kr */}
        <div className={`form-check form-switch text-${props.mode===`light`?`dark`:`light`}`}>
  {/* <input className="form-check-input" type="checkbox" onClick={props.toogleMode} role="switch" id="switchCheckDefault"/> */}
  {/* ya function ko parent masy child component ma lany ky lia props use hova hn  */}
  <label className="form-check-label" htmlFor="switchCheckDefault">EnableDarkMode</label>
</div>
      </div>
    </div>
  </nav>
  // https://stock.adobe.com/search?k=%22flowers+closeup%22
);
}
Navbar.propTypes = {
title: PropTypes.string.isRequired,
aboutText: PropTypes.string
};


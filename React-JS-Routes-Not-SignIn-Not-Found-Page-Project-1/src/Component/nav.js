// Adding in useState, useEffect with loading effect loader 
import React, { useState, useEffect } from 'react';
// with loader page uploading with styleling
import Loading from '../Loading';
import { Link } from "react-router-dom";


function Nav() {
  // Loading Compoent page with useState with useEffect calling
  let LoadingClickPage = () => {
    let [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
      // Simulate an useState with useEffect call
      setTimeout(() => {
        setIsLoading(false);
      }, 1200);
    }, []);

    if (isLoading) {
       return <Loading />;
     }
  };
  // if is true Loading Compoent page with Loading Tag apply
  /*  if (isLoading) {
     return <Loading />;
  } */


  return (
    <>
      <div className="hero_area">
        {/*  <!-- header section strats --> */}
        <header className="header_section">
          <nav className="navbar navbar-expand-lg custom_nav-container ">

            {/* <a className="navbar-brand" href="index.html"> </a>*/}
            <Link to="/" className="navbar-brand" onClick={LoadingClickPage}>
              <span>{/* <Loading/> */}Giftos</span>
            </Link>



            <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span className=""></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <ul className="navbar-nav  ">

                <li className="nav-item active">
                  {/* <a className="nav-link" href="index.html">Home <span className="sr-only">(current)</span></a> */}
                  <Link to="/" className="nav-link" onClick={LoadingClickPage}>Home <span className="sr-only">(current)</span></Link>
                </li>

                <li className="nav-item">
                  <Link to="/shop" className="nav-link">Shop</Link>
                </li>

                <li className="nav-item">
                  {/* <a className="nav-link" href="why.html">Why Us</a> */}
                  <Link to="/whyus" className="nav-link">Why us</Link>
                </li>

                <li className="nav-item">
                  {/* <a className="nav-link" href="testimonial.html">Testimonial</a> */}
                  <Link to="/testimonial" className="nav-link">Testimonial</Link>
                </li>

                <li className="nav-item">
                  {/* <a className="nav-link" href="contact.html">Contact Us</a> */}
                  <Link to="/contact" className="nav-link">Contact Us</Link>
                </li>


              </ul>
              <div className="user_option">

                <Link to="/login">
                  <i className="fa fa-user" aria-hidden="true"></i>
                  <span>
                    Login
                  </span>
                </Link>

                <Link to="/login">
                  <i className="fa fa-shopping-bag" aria-hidden="true"></i>
                </Link>

                <form className="form-inline ">
                  <Link to="/login">
                    <button className="btn nav_search-btn" type="submit">
                      <i className="fa fa-search" aria-hidden="true"></i>
                    </button>
                  </Link>
                </form>

                
              </div>
            </div>
          </nav>
        </header>
        {/* <!-- end header section --> */}</div>
    </>
  );
}

export default Nav;
// Adding in useState
import React, { useState} from 'react';
import { Routes, Route } from 'react-router-dom';
/* import logo from './logo.svg';
import './App.css'; */

import ProtectedRoute from './Component/protectedRoute';
import LoginPage from './Component/Login/login';
import PageNotFound from './Component/404page';

import Home from './Component/home';
import Shop from './Component/LatestProduct/shop';
import WhyUs from './Component/WhyUs/whyUs';
import Testimonial from './Component/Testimonial/testimonial';
import Contact from './Component/Contact/contact';
import Nav from './Component/nav';
import Footer from './Component/footer';


function App() {
  let [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <>
      <Nav />
      <Routes>       
      <Route path="/" className="btn btn-info" element={<Home />} />

        {/*  Protect the dashboard page */}
        <Route path="/shop" /* onClick={LoadingClick} */ element={<ProtectedRoute isAuthenticated={isAuthenticated}>
          <Shop />
        </ProtectedRoute>
        } />

        <Route path="/login" element={<LoginPage setAuthenticated={setIsAuthenticated} />} />
        <Route path="/whyus" element={<WhyUs />} />
        <Route path="/testimonial" element={<Testimonial />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/*" element={<PageNotFound />} />

      </Routes>
      <Footer />
    </>
  );
}
export default App;

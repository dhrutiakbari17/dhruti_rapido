  import React from 'react'
  import  './App.css'
  import safetyy1 from './assets/safety1.png'
  import safetyy2 from './assets/safety4.png'
  import safetyy3 from './assets/safety5.png'
  import safetyy4 from './assets/safety6.png'
  import safetyy5 from './assets/safety7.png'
  import Contact from "./Contact";
import Careers from "./Careers";

import Press from "./Press";
import Blog from "./Blog";
import About from "./About";
import Navbar from './navbar'
import { Link } from 'react-router-dom'


  function Safety() {
    return (
      <div>
          
<br /><br /><br /><br />

            <div className="box2">
                <img src={safetyy1} alt="" />
            </div>

            <div className="main22">
                <img src={safetyy2} alt="" />
                <img src={safetyy3} alt="" />
            </div>

            <div className="main23">
                <img src={safetyy4} alt="" />
            </div>
            <div className="main24">
                <img src={safetyy5} alt="" />
            </div>

            <div className="inner8">

  <div className="main8">
    <p>Customer app</p>
  </div>

  <div className="main9">
    <p>Captain app</p>
  </div>

  <div className="main10">
    <a href="">Home</a>
    <a href="">About Us</a>
    <a href="">Careers</a>
    <a href="">Saftey</a>
    <a href="">Blog</a>
    <a href="">Press</a>
    <a href="">Privacy Policy</a>
  </div>

  <div className="main11">
    <a href="">Customer Terms -Bike  Taxi</a>
    <a href="">Customer Terms -Cabs and Auto</a>
    <a href="">Corporate Affiairs</a>
    <a href="">Captain  Terms- Bike Taxi</a>
    <a href="">Captain Terms-Cabs and Auto</a>
  </div>

  
 </div>
<div className="f">
  <p>© 2026 Roppen Transportation. All rights reserved.</p>
</div>    
      </div>
    )
  }
  
  export default Safety
  

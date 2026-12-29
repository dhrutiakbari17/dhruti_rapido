import React from 'react'
import './App.css'
import about from './assets/about1.png'
import about2 from './assets/about2.png'
import aravind from './assets/aravind.png'
import pavan from './assets/pavan.png'
import rishi from './assets/rishi.png'
import images from './assets/images.png'
import Contact from "./Contact";
import Careers from "./Careers";
import Safety from "./Safety";
import Press from "./Press";
import Blog from "./Blog";

import { Link } from 'react-router-dom'
function About() {
  return (
    <div>
   
      
        <div className="main12">
            <div className="txt">
                <h1>India’s Beloved</h1>
                <h2>Bike Taxi Service</h2>
                <h3>We are not an option, we are a choice</h3>
                <p>We're #1 choice of 10 Million people because we're the solution of India's intra-city commuting problems. With assured safety, we also provide economically priced rides.</p>
                <h3>What makes us different?</h3>
                <p>Our bike taxis can dodge the traffic during peak hours and get you to the destination in a jiffy! So when you think travel, think Rapido.</p>
            </div>
          <div className="main13">
            <div className="orange-bg"></div>
            {/* <div className="white"></div> */}
                         <div className="img9">
                <img src={about} alt="" />
            </div>
            <div className="img10">
                <img src={about2} alt="" />
            </div>
          </div>
        </div>


           <section className="success">
            <div className="content">
              <h1>Champions of our success story</h1>
              <p>Rapido has come a long way ever since its inception in 2015. With a lot of hardwork and perseverance we have made a place for ourselves in the market. As a brand and as a service, it is our constant endeavour to redefine ourselves.</p>
            </div>

            <div className="founders">
              <div className="founder">
                <div className="photo">
                  <div className="orange"></div>
                  <img src={rishi} alt="" />
                </div>
                <h3>Rishikesh S R</h3>
                <p>Founder</p>
                </div>

                <div className="founder">
                <div className="photo">
                  <div className="orange"></div>
                  <img src={pavan} alt="" />
                </div>
                <h3>Pavan Guntupalli</h3>
                <p>Founder</p>
                </div>

                <div className="founder">
                <div className="photo">
                  <div className="orange"></div>
                  <img src={aravind} alt="" />
                </div>
                <h3>Aravind Sanka</h3>
                <p>Founder</p>
                </div>
                </div>
           </section>
           <br />

           <section className="hello2">
            <h1>Jobs @ Rapido</h1>
            <p>Join us in exploring a world of endless opportunities. Let’s find a spot for you.</p>
            <a href="">Work with us</a>
           </section>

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
  <p style={{color:'white'}}>© 2026 Roppen Transportation. All rights reserved.</p>
</div>
    </div>
  )
}

export default About

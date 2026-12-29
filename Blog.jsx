import React from 'react'
import './App.css'
import car from './assets/1.png'
import cares from './assets/2.png'
import car1 from './assets/3.png'
import c1 from './assets/11.png'
import c2 from './assets/12.png'
import c3 from './assets/13.png'
import car2 from './assets/4.png'
import car3 from './assets/5.png'
import car4 from './assets/6.png'
import Contact from "./Contact";
import Careers from "./Careers";
import Safety from "./Safety";
import Press from "./Press";

import About from "./About";
import Navbar from './Navbar'
import { Link } from 'react-router-dom'



function Blog() {
  return (
    <div>
        



      <div className="main15">
        <h1>Blog</h1>
        <div className="blog">
            <div className="white">
                <div className="img6">
                    <img src={car} alt="" style={{height:'200px',width:'350px'}}  />
                    <div className="txt15">
                        <h4>Jaw dropping prices on Brand new cars</h4>
                    </div>
                </div>
            </div>

        <div className="white">
                <div className="img6">
                    <img src={cares} alt=""   style={{height:'200px',width:'350px'}}/>
                    <div className="txt15">
                        <h4>Find your dream car at price you won't believe</h4>
                    </div>
                </div>
            </div>

            <div className="white">
                <div className="img6">
                    <img src={car1} alt=""   style={{height:'200px',width:'350px'}}/>
                    <div className="txt15">
                        <h4>Business Travel Show reports a win-win solution for travel managers and employees</h4>
                        <h5>A survey published by the Business Travel Show found that 58 percent of business travel buyers agree that alternative transport providers such as Rapido</h5>
                    </div>
                </div>
            </div>
            
        </div>
      </div>




       
       <div className="main15">
        
        <div className="blog">
            <div className="white">
                <div className="img6">
                    <img src={c1} alt=""  style={{height:'200px',width:'350px'}} />
                    <div className="txt15">
                        <h4>Boost Business Productivity with these Tips</h4>
                    </div>
                </div>
            </div>

<div className="white">
                <div className="img6">
                    <img src={c2} alt=""  style={{height:'200px',width:'350px'}} />
                    <div className="txt15">
                        <h4>Traveler first Business Travel Program </h4>
                    </div>
                </div>
            </div>

            <div className="white">
                <div className="img6">
                    <img src={c3} alt=""  style={{height:'200px',width:'350px'}} />
                    <div className="txt15">
                        <h4 >Make Commute Hassle Free </h4>
                        <h5></h5>
                    </div>
                </div>
            </div>
            
        </div>
      </div>


<div className="main15">
        
        <div className="blog">
            <div className="white">
                <div className="img6">
                    <img src={car2} alt=""  style={{height:'200px',width:'350px'}} />
                    <div className="txt15">
                        <h4>Delight your Customers with this</h4>
                        
                    </div>
                </div>
            </div>

<div className="white">
                <div className="img6">
                    <img src={car3} alt=""  style={{height:'200px',width:'350px'}} />
                    <div className="txt15">
                        <h4>Help your Business Grow and Travel Faster</h4>
                        
                    </div>
                </div>
            </div>

            <div className="white">
                <div className="img6">
                    <img src={car4} alt=""  style={{height:'200px',width:'350px'}} />
                    <div className="txt15">
                        <h4>HELMET AWERNESS CAMPAIGN BY RAPIDO</h4>
                        <h5></h5>
                    </div>
                </div>
            </div>
            
        </div>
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

export default Blog

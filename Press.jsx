import React from 'react'
import './App.css'
import pres1 from './assets/press1.png'
import pres2 from './assets/press2.png'
import pres3 from './assets/press3.png'
import pres4 from './assets/press5.png'
import pres5 from './assets/press7.png'
import Contact from "./Contact";
import Careers from "./Careers";
import Safety from "./Safety";

import Blog from "./Blog";
import About from "./About";
import Navbar from './Navbar'
import { Link } from 'react-router-dom'


function Press() {
  return (
    <div>
     

<div className="main16">
    <h1>Press and Media</h1>
    <div className="blog1">
        <div className="white1">
            <div className="img7">
                <img src={pres1} alt="" />
                <div className="txt16">
                    <h4>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quia obcaecati debitis corporis ab repellendus facilis consequatur sapiente labore distinctio voluptatibus voluptatem ipsam delectus natus, ea rerum consequuntur iste voluptates veritatis!</h4>
                </div>
            </div>
        </div>

        <div className="white1">
            <div className="img7">
                <img src={pres2} alt="" />
                <div className="txt16">
                    <h4>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quia obcaecati debitis corporis ab repellendus facilis consequatur sapiente labore distinctio voluptatibus voluptatem ipsam delectus natus, ea rerum consequuntur iste voluptates veritatis!</h4>
                </div>
            </div>
        </div>

        <div className="white1">
            <div className="img7">
                <img src={pres3} alt="" />
                <div className="txt16">
                    <h4>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quia obcaecati debitis corporis ab repellendus facilis consequatur sapiente labore distinctio voluptatibus voluptatem ipsam delectus natus, ea rerum consequuntur iste voluptates veritatis!</h4>
                </div>
            </div>
        </div>

    </div>
</div>




<div className="main16">
    <br />
    <br />
    
   
    <div className="blog1">
        <div className="white1">
            <div className="img7">
                <img src={pres3} alt="" />
                <div className="txt16">
                    <h4>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quia obcaecati debitis corporis ab repellendus facilis consequatur sapiente labore distinctio voluptatibus voluptatem ipsam delectus natus, ea rerum consequuntur iste voluptates veritatis!</h4>
                </div>
            </div>
        </div>

        <div className="white1">
            <div className="img7">
                <img src={pres4} alt="" />
                <div className="txt16">
                    <h4>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quia obcaecati debitis corporis ab repellendus facilis consequatur sapiente labore distinctio voluptatibus voluptatem ipsam delectus natus, ea rerum consequuntur iste voluptates veritatis!</h4>
                </div>
            </div>
        </div>

        <div className="white1">
            <div className="img7">
                <img src={pres1} alt="" />
                <div className="txt16">
                    <h4>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quia obcaecati debitis corporis ab repellendus facilis consequatur sapiente labore distinctio voluptatibus voluptatem ipsam delectus natus, ea rerum consequuntur iste voluptates veritatis!</h4>
                </div>
            </div>
        </div>

    </div>
</div>

<div className="main16">
     <div className="blog1">
        <div className="white1">
            <div className="img7">
                <img src={pres1} alt="" />
                <div className="txt16">
                    <h4>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quia obcaecati debitis corporis ab repellendus facilis consequatur sapiente labore distinctio voluptatibus voluptatem ipsam delectus natus, ea rerum consequuntur iste voluptates veritatis!</h4>
                </div>
            </div>
        </div>

        <div className="white1">
            <div className="img7">
                <img src={pres5} alt="" />
                <div className="txt16">
                    <h4>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quia obcaecati debitis corporis ab repellendus facilis consequatur sapiente labore distinctio voluptatibus voluptatem ipsam delectus natus, ea rerum consequuntur iste voluptates veritatis!</h4>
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

export default Press

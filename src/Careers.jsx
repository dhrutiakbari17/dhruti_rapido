import React from 'react'
import './App.css'
import cre1 from './assets/career1.png'
import cre2 from './assets/career2.png'
import dhruti1 from './assets/work1.png'
import dhruti2 from './assets/work2.png'
import dhruti3 from './assets/work3.png'
import dhruti4 from './assets/carous1.png'
import dhruti5 from './assets/carous2.png'
import dhruti6 from './assets/carous3.png'
import dhruti7 from './assets/vilas1.png'
import dhruti8 from './assets/vilas2.png'
import Contact from "./Contact";

import Safety from "./Safety";
import Press from "./Press";
import Blog from "./Blog";
import About from "./About";
import Navbar from './Navbar'
import { Link } from 'react-router-dom'

function Careers() {
  return (
    <div>
        
      
      <div className="main18"><br /><br />
        <div className="txt4">
            <h1 style={{color:'black'}}>Be a part of our team </h1>
            <p>We are so glad you want to join us in exploring   <br />a world of endless  opportunities at Rapido. <br /> Let’s find a spot for you.</p>
            <button>View Jobs</button>
        </div>
        <div className="main19">
            <div className="or"></div>
            <div className="wh"></div>
            <div className="img19">
                <img src={cre1} alt="" />
            </div>
            <div className="img20">
                <img src={cre2} alt="" />
            </div>
        </div>
      </div>



      <div className="main20">
        <h1 style={{color:'black'}}>Why work with us</h1>
        <br /><br />
        <div className="care">
          <img src={dhruti1} alt="" />
          <img src={dhruti2} alt="" />
          <img src={dhruti3} alt="" />
        </div>
        <div className="vilas">
         <div className="p1">
           <p style={{color:'black',fontSize:17}}>We pride ourselves on rewarding great work with great compensation.</p>
      </div>  
      <div className="p2">
         <p  style={{color:'black', fontSize:17}}>Flexible hours and vacation. Night owls welcome.</p>
      </div>
      <div className="p3">
      <p style={{color:'black', fontSize:17}}>Meet new cultures and enjoy our crew from all over the world</p>   
     </div>      
</div>
<br /><br /><br />
<div className="me">
 
   <img src={dhruti4} alt="" />
  <img src={dhruti5} alt="" />
  <img src= {dhruti6}alt="" />

 
  </div>
        </div>

        <div className="main21">
          <h1 style={{textAlign:'center', padding:30}}>What our employees say</h1>
          <div className="h3">

            <div className="h1" style={{backgroundColor:'white' ,height:'210px',width:'650px',gridGap:'20px'}}>
             <div className="o1">
              <img src={dhruti7} alt=""  style={{padding:5}}/>
           </div>
           <div className="t1">
            <p style={{ lineHeight:1.3}}>Rapido, for me hold's  a special place . I was <br />skeptical before joining . But after I joining ,<br /> the experience  Speak for itself. <br /> Hardworking and goal oriented team as <br />well as  Manager . Everyday , I lern ... </p>
         
           </div>
          </div>

          <div className="h2">
            <div className="o2">
              <img src={dhruti8} alt=""  style={{padding:6}}/>
           </div>
           <div className="t2">
            <p style={{lineHeight:1.3}}>Rapido has been Home for me. Pleasant <br />multicultural environment and the <br /> enthusiasm which everyone around carries <br /> is  infectious. Pround to be a part of Rapido </p>
           </div>
          </div>

          </div>
          </div>  <br /><br /><br /><br /><br /><br /><br /><br /><br />
          <div className="o5"></div>

          <br /><br /><br /><br /><br /><br />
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

export default Careers

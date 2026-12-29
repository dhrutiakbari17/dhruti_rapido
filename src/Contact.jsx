    import React from 'react'
    import './App.css'

import Careers from "./Careers";
import Safety from "./Safety";
import Press from "./Press";
import Blog from "./Blog";
import About from "./About";
import Navbar from './navbar';

    function Contact() {
      return (
        <div>
             



          <div className="main17">
            <div className="hev"><h1 style={{fontSize:40, color:'black', fontFamily:'inherit' }}>You can find us here </h1>
            <p style={{color:"gray", justifyContent:"flex-start"}}>Find help for your queries here:</p>
            {/* <p style={{color:'black'}}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Corporis placeat repellendus nam? At, et pariatur eligendi nulla eius voluptatem fugit ullam provident natus eos quia laborum ratione dolores sit nam!</p> */}
            <div className="form1">
                <form action="">
                <label htmlFor="">Name*</label>
                <input type="text" placeholder='Enter your name' /><br />

                <label htmlFor="">Email Address*</label>
                <input type="email" placeholder=''/><br />

                <label htmlFor="">Mobile Number*</label>
                <input type="number" /><br />

                <label htmlFor="">You are a*</label>
                <select name="" id="">
                <option value="">-select-</option>
                <option value="">Captain</option>
                <option value="">Customer</option>
                </select><br />
<br />
                <label htmlFor="">Comment*</label>
                <textarea name="" id=""></textarea><br /><br /><br />

                <button>Submit</button>

            </form>
            </div></div>
       <div className="details">
         <div className="add">
            <h3 style={{color:'black'}}>Registered Office Address:</h3>
            <p style={{color:'black'}}>Roppen Transportation Services Pvt Ltd, 3rd Floor, Sai Prithvi Arcade, Megha Hills, Sri Rama Colony, Madhapur, Hyderabad - 500081.</p>
            <p style={{color:'black'}}>CIN:U52210TG2015PTC097115</p>
          </div>
          <div className="add">
            <h3 style={{color:'black'}}>City Office</h3>
            <p style={{color:'black'}}>Rapido office, 648, 1st Main Rd, Muneswara Nagar, Sector 6, HSR Layout, Bengaluru, Karnataka 560102</p>
          </div>
          <div className="add">
            <h3 style={{color:'black'}}>Corporate Office</h3>
            <p style={{color:'black'}}>Mantri Commercio - Spatium Tower A, Sy No 51/2, 51/3, 51/4, Of Devarabeesanahalli Village And Hjem 39/5 Of Kariyammana Agrahara Village Varthur Hobli, Bangalore East Taluk, Bangalore.</p>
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
    
    export default Contact
    

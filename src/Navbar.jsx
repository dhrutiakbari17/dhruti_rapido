import React from "react";
import Contact from "./Contact";
import Careers from "./Careers";
import Safety from "./Safety";
import Press from "./Press";
import Blog from "./Blog";
import About from "./About";


import Home from "./Home";
import './App1.css'
import { BrowserRouter as Router,Link,Route,Routes } from "react-router-dom";


function Navbar(){
  return(
    <div>
  

      <Router>
      
    <div className="h1">
      <Link to='/navbar' style={{color:"black"}}>Home</Link>
          <Link to='/about'  style={{color:"black"}}>About</Link>
        <Link to='/safety' style={{color:"black"}}>Safety</Link>
          <Link to='/careers' style={{color:"black"}}>Careers</Link>
          <Link to='/blog' style={{color:"black"}}>Blog</Link>
          <Link to='/press' style={{color:"black"}}>Press</Link>
          <Link to='/contact' style={{color:"black"}}>Contact</Link>

    </div>
     
             
                     <Routes>
          <Route path='/navbar' element={<Home/>}/>
          <Route path="/" element={<Home/>}/>
          
          <Route path='/about' element={<About/>}/>
          <Route path='/safety' element={<Safety/>}/>
          <Route path='/careers' element={<Careers/>}/>
          <Route path='/blog' element={<Blog/>}/>
          <Route path='/press' element={<Press/>}/>
          <Route path='/contact' element={<Contact/>}/>
        </Routes>

     
    
         </Router>


         

    </div>
    
  )
}
export default Navbar;

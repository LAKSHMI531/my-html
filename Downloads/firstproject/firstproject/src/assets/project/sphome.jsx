import React from "react";
import { Outlet } from "react-router-dom";
// import Top from "./top.jsx";
// import Bottom from "./bottom.jsx";
// import Nav from "./nav.jsx";
import Sphead from "./sphead.jsx";
import Spfoot from "./spfoot.jsx";
const Sphome=()=>{
    return(
        <>
        {/* <Sphead/> */}
       {/* <Nav/> */}
        {/* <ul>    */}
 {/* <li><Link to="/marrypage">marry</Link></li>  */}
 {/* <Outlet/>   
 <Spfoot/>      
   
        </ul> */}
  <Sphead />
     
        <Outlet />
      <Spfoot />
        </>
    )
}

export default Sphome;
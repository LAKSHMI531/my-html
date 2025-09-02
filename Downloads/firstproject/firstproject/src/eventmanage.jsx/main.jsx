import React from "react";
import { Link,Outlet } from "react-router-dom";
import Top from "./top.jsx";
import Bottom from "./bottom.jsx";
import Nav from "./nav.jsx";
const Main=()=>{
    return(
        <>
        <Top/>
       <Nav/>
        <ul>   
 {/* <li><Link to="/marrypage">marry</Link></li>  */}
 <Outlet/>   
 <Bottom/>      
   
        </ul>

        </>
    )
}

export default Main
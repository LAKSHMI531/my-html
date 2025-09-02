import React from "react";
import { Link,Outlet, useNavigate } from "react-router-dom";
import Header from "../fix.jsx/header";
import Footer from "../fix.jsx/footer";
const Home=()=>{
    const Navigation=useNavigate();
const Myfun=()=>{
    Navigation("/users");
}
    
    return(
        <>
        <Header/>
        <h1>hello home page</h1>
        <ul>
            <li><Link to="/about-page">About</Link></li>
        <li>
            <Link to="/info-page">INFO</Link>
        </li>
        <li><Link to="/users-page?name=aditya&id=123">users</Link></li>
        <li><Link to="/userdetails-page">userdetails</Link></li>

       
        <Outlet></Outlet>
        <Footer/>
        </ul>
        <button onClick={Myfun}>Navigation</button>
        </>
        
    )
}
export default Home;
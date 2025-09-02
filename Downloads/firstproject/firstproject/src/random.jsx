import React from "react";
import { useState } from "react";
import './pic.css';
import myimg from "./img2.jpg";
import myimg1 from "./img3.jpg";
import myimg2 from "./img4.jpg";
import myimg3 from "";

const Image =()=>{
    const[test,setTest]=useState();
    const myarr =[
      <img src={myimg} alt="img1" height="300px" width="300px" />,
      <img src={myimg1} alt="img1" height="300px" width="300px"/>,
      <img src={myimg2} alt="img1" height="300px" width="300px"/>,
      <img src={myimg3} alt="img1" height="300px" width="300px"/>
     
    ]
    const Myfun =()=>{
        let nam = Math.floor(Math.random()*myarr.length);
        console.log(nam)
        setTest(myarr[nam])
    }
    return(
       <>
       <div className="hell">{test} </div>
       <button onClick={Myfun}>Click me</button>
       </>
    )
}
export default Image;
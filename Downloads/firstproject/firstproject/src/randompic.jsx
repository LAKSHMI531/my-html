//  import React from "react";
//  import "./pic.module.css";
//   import img1 from "./img1.jpg";
//  import img2 from "./img2.jpg";
//  import img3 from "./img3.jpg";
//  import { useState } from "react";
//  const Fun=()=>{
//  const [ test,setTest]=useState();
//  const myimg=[
//     <img src="./img1.jpg"></img>,
//     <img src="./img2.jpg"></img>,
//     <img src="./img3.jpg"></img>
//  ]
//  const Funn=()=>{
// let random=Math.floor(Math.random()*myimg.length+1);
// console.log(random);
// setTest(myimg[random])
//  }
//  return(
//     <>
//     <div className={styles.hell}>{test}</div>
//     <button onClick={Funn}>click me</button>
//     </>
//  )
// }
// export default Fun
import React from "react";
import { useState } from "react";
import './pic.css';
import myimg from "./img1.jpg"
import myimg1 from "./img2.jpg"
import myimg2 from "./img3.jpg"

const Image =()=>{
    const[test,setTest]=useState();
    const myarr =[
      <img src="./img1.jpg" alt="img1" height="300px" width="300px"></img>,
      <img src="./img2.jpg" alt="img2"></img>,
      <img src="./img3.jpg" alt="img3"></img>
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
       <img src={myimg} alt="image1" height={300} width={300}/>
       </>
    )
}
export default Image;
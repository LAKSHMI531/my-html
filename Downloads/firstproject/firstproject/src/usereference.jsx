import React from "react";
import { useRef } from "react";
const Fun=()=>{
    const myref=useRef(0);
    const mine=()=>{
    console.log("hello reference");
    // myref.current +=1;
    }
    return(
        <>
        
        <button onClick={mine }>click here</button>
        {/* <h1>{myref}</h1> */}
        </>
    )
}
export default Fun
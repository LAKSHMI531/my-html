import React from "react";
 import { useState } from "react";
import { useEffect } from "react";
const Fun=()=>{
    const[mine,setMine]=useState(0);
    const[mine1,setMine1]=useState(0);

    const Hello=()=>{
 setMine(mine+1);
 document.title= `mytitle${mine}`;
    }
    const Hello1=()=>{
        setMine1(mine1+1);
           }
    
useEffect(()=>{
    console.log("veera");
},[mine1])


    return(
        <>
        <h1>hello guys</h1>
    
        <button onClick={Hello}>click me</button>
        <button onClick={Hello1}>click me</button>

        <h3>value:{mine}</h3> 
        <h1>my sum:{mine1}</h1>
        </>
    )
}
export default Fun
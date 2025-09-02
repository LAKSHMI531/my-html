import React from "react";
import Child from "./child";
const Parent=()=>{
    const mydata=[{
        name:"bandaru",depart:"MCA",cost:"color"
    }];
    const name="lakshmi";
    return(
        <>
        <h1>this is my parent</h1>
         <Child depart={mydata} myname={name} /> 
       
        </>
    )
}
export default Parent;
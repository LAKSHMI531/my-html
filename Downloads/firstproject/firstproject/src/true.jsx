import React from "react";
import "./true.css"
import { useState } from "react";
const Fun=()=>{
const [ test,settest]=useState(false);
const True=()=>{
settest(true);
}
const False=()=>{
    settest(false);
}
return(
    <>
    <div>
   <div className={test ? "red" : "green"}>
    {/* { test ? "true" : "false"} */}
   </div>
   <button onClick={True}>Change</button>
   <button onClick={False}>Reset</button>
   </div>
    </>
)
}
export default Fun
import React from "react";

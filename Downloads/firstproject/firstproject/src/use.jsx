// import React from "react";
import { useState } from "react";

const Fun=()=>{
    
    const [test,settest]=useState(0);
    const increment=()=>{
        if(test<20){
         settest(test+1);
        }
        else{
            alert("you reached to the limit");
        }
     }
     const decrement=()=>{
        if(test>0 ){
            settest(test-1);
    
            
        }else{
            settest(0);
            alert("you reached to the limit");
        }
      
     }
     const reset=()=>{
        settest(0);
        alert("reset the count");
     }
    return(
        <>
        <h2>mynumber:{test}</h2>
        <button onClick={increment}>increment</button>
        <button onClick={decrement}>decrement</button>
        <button onClick={reset}>reset</button>
        </>
    )
    
}
export default Fun
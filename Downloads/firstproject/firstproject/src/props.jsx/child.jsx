import React from "react";
const Child=(props)=>{
    const {depart,myname}=props;
    console.log(depart);
    return(
        <>
        <h1>this is child</h1>
         <h1>{props.name} {props.phonenumber}</h1> 
         <h3>NAME:{ depart.name}</h3>
         <p>department:{depart.cost}</p>
          <p>full name:{myname.name}</p> 
        </>
    )
}
export default Child;
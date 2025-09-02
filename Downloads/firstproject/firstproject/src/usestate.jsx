import React from "react";
import "./true.css";
import image1 from "./img2.jpg";
import image2 from "./img3.jpg";
import image3 from "./img4.jpg";
import { useState } from "react";
const Fun=()=>{
const[image,setImage]=useState();
let arr=[<img height="100%" width="100%" src={image1}/>,
    <img height="100%" width="100%" src={image2}/>,
    <img height="100%" width="100%" src={image3}/>
]
const Myimg=()=>{
    let random=Math.floor(Math.random()*arr.length);
    console.log(random);
    setImage(arr[random]);

}



    return(
        <>
        <div className="mine">{image}</div>
        <button onClick={Myimg}>click here</button>
        </>
    )
}
export default Fun
// import React from "react";
//  import "./true.css";
//  import { useState } from "react";<></>
//  const Fun=()=>{

// let myarr=[{name:"lakshmi",id:4004,village:"kpm"},
//     {name:"dcsjci",id:4005,village:"jdh"},
//     {name:"ejrfiwue",id:4006,village:"cpn"},
//     {name:"qwshdeinfn",id:4007,village:"lvm"}
// ]
// const[myobj,setMyobj]=useState(myarr);
//     return (
// <>
// {myobj.map((item,index)=>{
//     return <div className="main" key={item.id}>
//         <h2>{item.id}</h2>
//         <h2>{item.name}</h2>
//         <h2>{item.village}</h2>
//     </div>
// })};
// </>
//     )
//  }
//  export default Fun
// import React from "react";
// import "./true.css";
// import { useState } from "react";
// const Fun=()=>{
//     const[count,setCount]=useState(0);
//     function inc(){
//         if(count<20){
// setCount(count+1)
//     }else
//         return alert("you reached to the limit");
//     }
//     function dec(){
//         if(count<20&&count>0){
// setCount(count-1)
//     }else
//         return alert("you reached to the limit");
//     }
//     function rec(){
//         setCount(0);
//     }
//     return(
//         <>
//         <h1>{count}</h1>
//         <button onClick={inc}>incre</button>
//         <button onClick={dec}>decre</button>
//         <button onClick={rec}>reset</button>

//         </>
//     )
// }
// export default Fun

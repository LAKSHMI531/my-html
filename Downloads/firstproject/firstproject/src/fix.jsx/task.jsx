import React from "react";
import styles from "./fix.module.css"
import { useState } from "react";
import { Link ,useNavigate,Outlet} from "react-router-dom";
const Fun=()=>{
     const[data,setData]=useState(
            {username:"",rollno:""}
        );
        const Navigation=useNavigate();
        const mine=()=>{
          Navigation("/tablepage");  
          console.log(data);
      }
    return(
        <>
        <div  >
                 <input type="text" placeholder="username" className={styles.set}
                             onChange={(e)=>{setData({...data,username:e.target.value})}}></input>
                             <input type="number" placeholder="rollno" className={styles.set}
                             onChange={(e)=>{setData({...data,rollno:e.target.value})}}/>
            <button className={styles.submit} onClick={mine}>add
            <li><Link to="/tablepage"></Link>table</li> 
            </button>
        </div>
        </>
    ) 
}
export default Fun;
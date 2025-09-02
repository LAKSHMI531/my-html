import React from "react";
import styles from "./sign.module.css";
import {  Link,Outlet,useNavigate } from "react-router-dom";
const Drop=()=>{
   
          const Navigation=useNavigate();
                const Myfun=()=>{
                    Navigation("/student");
                } 
                const Myfun1=()=>{
                    Navigation("/menter");
                } 

return(
    <>
    <div>LAKSHMI</div>
    <div className={styles.box}>
        <div className={styles.one}><button onClick={Myfun}>STUDENT</button></div>
        <div className={styles.two}><button onClick={Myfun1}>STUDENT</button></div>
    </div>

    </>
)
}
export default Drop;
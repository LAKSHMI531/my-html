
import React from "react";
import styles from "./eventmanage.module.css";
import {  Link,Outlet,useNavigate } from "react-router-dom";
const Home=()=>{
       const Navigation=useNavigate();
        const Myfun=()=>{
            Navigation("/mysign");
        }  
    return(
        <>
       <div className={styles.ours}>
        <div className={styles.up}>
          <div className={styles.ourlogo}></div>
          <h1 className={styles.hey}>BV</h1>
          <h1 className={styles.hey}>EVENT MANAGEMENT</h1>
          <h3 className={styles.hey1}>"Today is your Oppertunity to build the tomorrow you want"</h3>
          <button className={styles.get} onClick={Myfun}>Get started
                
                     <Link to="/signinpage"></Link> 
              </button>
        </div>
        <div className={styles.down}></div>
       </div>
         </>
    )
}
export default Home;
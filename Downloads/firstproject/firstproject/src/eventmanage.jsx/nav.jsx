import React from "react";
import styles from "./eventmanage.module.css";
import {  Link,Outlet,useNavigate } from "react-router-dom";
const Nav=()=>{ 
    const Navigation=useNavigate();
    const Myfun=()=>{
        Navigation("/mysign");
    }  
    const Myfun1=()=>{
        Navigation("/aboutpage");
    }  
    const Myfun3=()=>{
        Navigation("/mylogin");
    }  
    const Myfun2=()=>{
        Navigation("/mysign");
    }  
   
return(
    <> 
  
    <div className={styles.nav}>
        <div className={styles.sup}></div>
        <div className={styles.sub}>
        <button className={styles.home} onClick={Myfun}>Home
            <Link to="/mysign"></Link>
        </button>
        <button className={styles.about} onClick={Myfun1}>Aboutus
      
           <Link to="/aboutpage"></Link> 
    </button>
        <button className={styles.login} onClick={Myfun2}>sign in
       <Link to="/mylogin"></Link> 

        </button>
        <button className={styles.signin} onClick={Myfun3}>login
      <Link to="/mysign"></Link>
 
        </button>
        </div>
    </div>

    </>
)
}
export default Nav;
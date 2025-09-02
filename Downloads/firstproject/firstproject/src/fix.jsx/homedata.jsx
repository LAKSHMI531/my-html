import React from "react";
import styles from "./fix.module.css";
const HomeData=()=>{
    return(
        <>
    <div className={styles.first}>
         <div className={styles.first1}>
            <div className={styles.mini}>Marriage Events</div>
            <div className={styles.large}>
                <button className={styles.marriage}>Marriage Deatiles</button>
            </div>
         <div ></div>
     </div>
         <div className={styles.left}>
             <div className={pic}></div>
             <div className={pic}></div>
           <div className={pic}></div>
         </div> 
    </div>
  </>
    )
}
export default HomeData;
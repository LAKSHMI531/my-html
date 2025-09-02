
import React from "react";
import styles from "./home.module.css";
import { useNavigate,Link } from "react-router-dom";
const Myhome=()=>{
    const Navigation=useNavigate();
    const Marriage=()=>{
        Navigation("/marriage-details");
    }  
   
    return(
        <>
    <div className={styles.first}>
         <div className={styles.first1}>
            <div className={styles.mini}>Marriage Events</div>
            <div className={styles.large}>
              
                  <button className={styles.marriage} onClick={Marriage}>Marriage Details
                           <Link to="/marriage-details"></Link> 
                    </button>
            </div>
         <div ></div>
     </div>
         <div className={styles.left}>
            <div className={styles.pic}>
            </div>
            <div className={styles.pic1}></div>
            <div className={styles.pic2}></div>
           
         </div> 
    </div>
    <div className={styles.first}>
         <div className={styles.first1}>
            <div className={styles.mini}>Birthday party Events</div>
            <div className={styles.large}>
              
                  <button className={styles.marriage} onClick={Marriage}>Party Details
                           <Link to="/marriage-details"></Link> 
                    </button>
            </div>
         <div ></div>
     </div>
         <div className={styles.left}>
            <div className={styles.picb1}>
            </div>
            <div className={styles.picb2}></div>
            <div className={styles.picb3}></div>
           
         </div> 
    </div>
    <div className={styles.first}>
         <div className={styles.first1}>
            <div className={styles.mini}>Half saree Events</div>
            <div className={styles.large}>
              
                  <button className={styles.marriage} onClick={Marriage}>half saree Details
                           <Link to="/marriage-details"></Link> 
                    </button>
            </div>
         <div ></div>
     </div>
         <div className={styles.left}>
            <div className={styles.picv1}>
            </div>
            <div className={styles.picv2}></div>
            <div className={styles.picv3}></div>
           
         </div> 
    </div>
    <div className={styles.first}>
         <div className={styles.first1}>
            <div className={styles.mini}>Haldi Function Events</div>
            <div className={styles.large}>
              
                  <button className={styles.marriage} onClick={Marriage}>Haldi Details
                           <Link to="/marriage-details"></Link> 
                    </button>
            </div>
         <div ></div>
     </div>
         <div className={styles.left}>
            <div className={styles.pich1}>
            </div>
            <div className={styles.pich2}></div>
            <div className={styles.pich3}></div>
           
         </div> 
    </div>
  </>
    )
}
export default Myhome;
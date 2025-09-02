import React from "react";
import styles from "./eventmanage.module.css";
import { useNavigate ,Link} from "react-router-dom";
const Bottom=()=>{
    const Navigation=useNavigate();
    const Myfun=()=>{
        Navigation("/myhome");
    }  
    const Myfun1=()=>{
        Navigation("/aboutpage");
    }  
    const Detail=()=>{
        Navigation("/details");
    }  
return(
    <>
    <script src="https://kit.fontawesome.com/6488d05229.js" crossorigin="anonymous"></script>
    <div className={styles.bottom}>
        <div className={styles.name}></div>
        <div className={styles.sur}>
            <div className={styles.o1}>
                <h3>Usefull links</h3>
                 <div onClick={Myfun}>
                           <Link to="/myhome">Home</Link>
                       </div>
                       <div  onClick={Myfun1}>
                     
                          <Link to="/aboutpage">about us</Link> 
                   </div>
                      <div  onClick={Detail}>
                   <Link to="/details">contact us</Link> 
                   </div>

            </div>
            <div className={styles.o2}>
                BV  EVENT  MANAGEMENT
               <p>"Today is your Oppertunity
             to build the tomorrow you want"</p></div>
            <div className={styles.o3}>
                <div className={styles.o31}>
                <h3>CONTACT</h3>
                <h5>553-4,Bandaru Street</h5>
                <h5>Anaparthi,Andra pradesh</h5>
                <h5>India</h5>
                </div>
                <div className={styles.o32}>
                {/* <i class="fa-brands fa-facebook"></i>
                <i class="fa-brands fa-twitter"></i>
                <i class="fa-brands fa-instagram"></i>
                <i class="fa-brands fa-whatsapp"></i>    */}
                <p>veeravenkatalakshmi123@gmail.com</p>
                                             </div>
            </div>
        </div>
    </div>
    </>
)
}
export default Bottom
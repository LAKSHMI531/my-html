import React from "react";
import styles from "./forsign.module.css";
import { Link } from "react-router-dom";
    import { useState } from "react";
    import { useNavigate } from "react-router-dom";
    
const Mysign=()=>{
  
    
   const Navigation=useNavigate();
     const Myfun=()=>{
         Navigation("/mylogin");
     }  
 
        const[data,setData]=useState(
            {username:"",password:"",Mobile_number:"",email:""}
        
        );
        const mine=()=>{
            const regex = /[-`~!@#$%^&*()_+={}[\]/"';:,.<>?|]/
            const regex1 = /[a-z]/
            const regex2 = /[A-Z]/
            const regex3 = /[\d]/  //[0-9]
          
            if(data.username===""){
              alert("Enter username")
            }
            else if(data.password===""){
              alert("Enter password")
            }
            else if(data.password===""){
              alert("Enter Password")
            }else if(data.password.length<9){
              alert("Password Must be 9 character length")
            }else if(!regex1.test(data.password)){
              alert("Password Must contain one lowercase letter")
            }else if(!regex2.test(data.password)){
              alert("Password Must contain one uppercase letter")
            }else if(!regex3.test(data.password)){
              alert("Password Must contain one number")
            }else if(!regex.test(data.password)){
              alert("Password Must contain one special character")
            }
            else if(data.Mobile_number.length<10){
              alert("mobile number Must be 10 character length")
            }
            else if(data.email===""){
              alert("Enter email")
            }
            else if(!regex.test(data.email)){
              alert("Email Must contain one special character")
            }
            else if(data.email.length<10){
              alert("email Must be minimum 10 character length")
            }
            
             else{
              Myfun();
             }
            
             console.log(data);
        
          }
          
    return(
        <>
        {/* <h1>this is about my sign</h1> */}
        <script src="https://kit.fontawesome.com/6488d05229.js" crossorigin="anonymous"></script>

        <div className={styles.wholesign}>
             <div className={styles.minisign}>
               <div className={styles.sign}>
                     <div className={styles.heading}>
                        Sign in to Your Account
                    </div>
                    <div className={styles.icons}>
                        <h3>Login using social Networks</h3>
                        <div className={styles.gap}>
                        <i class="fa-brands fa-facebook"></i>
                        <i class="fa-brands fa-twitter"></i>
                        <i class="fa-brands fa-google"></i></div>
                    </div>
                    <div className={styles.parts}>
                    <input type="text" placeholder="username" className={styles.mesure}
                               onChange={(e)=>{setData({...data,username:e.target.value})}}></input>
                   <input type="password" placeholder="  Enter Email" className={styles.mesure}
                               onChange={(e)=>{setData({...data,email:e.target.value})}}/>
                               <input type="password" placeholder="  password" className={styles.mesure}
                               onChange={(e)=>{setData({...data,password:e.target.value})}}/>
                            <input type="number" placeholder="  Mobile number" className={styles.mesure}
                               onChange={(e)=>{setData({...data,Mobile_number:e.target.value})}}/>
                               
                              
                           </div> 
                  
                    <div className={styles.in}>

                    <button  onClick={mine} className={styles.submit}>submit
                                {/* <Link to="/mylogin"></Link> */}
                               </button>
                               <h4 onClick={Myfun}>
                              Click here to login if you already sign in <Link to="/mylogin">login</Link>
                               </h4>
                    </div>
                    </div>
               
                <div className={styles.matter}>
                  <h1>New Here?</h1>
                  <h3 className={styles.h3}>Sign in and discover a greate amount of fullfillness with us!</h3>
                  <h3>Thankyou you for choosing our Website to make your occasions very Buautifull</h3>
                  <div>❤️❤️❤️</div>
                </div> 
                </div>
            </div>
    
         </>
    )
}
export default Mysign;
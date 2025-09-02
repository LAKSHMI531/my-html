import React from "react";
import { useState } from "react";
import styles from "./sign.module.css";
import {  Link,Outlet,useNavigate } from "react-router-dom";
import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';const Sad=()=>{
    const[data,setData]=useState(
                         {email:"",password:""}  
                     )
                     const us=()=>{
                         const regex = /[-`~!@#$%^&*()_+={}[\]/"';:,.<>?|]/
                         const regex1 = /[a-z]/
                         const regex2 = /[A-Z]/
                         const regex3 = /[\d]/  //[0-9]
                         if(data.password===""){
                            toast.error("Enter password")
                         }
                         else if(data.password===""){
                           toast.error("Enter Password")
                           return;
                         }else if(data.password.length<9){
                           toast.error("Password Must be 9 character length")
                         }else if(!regex1.test(data.password)){
                           toast.error("Password Must contain one lowercase letter")
                         }else if(!regex2.test(data.password)){
                          toast.error("Password Must contain one uppercase letter")
                         }else if(!regex3.test(data.password)){
                           toast.error("Password Must contain one number")
                         }else if(!regex.test(data.password)){
                           toast.error("Password Must contain one special character")
                         }
                         
                         else if(data.email===""){
                            toast.error("Enter email")
                         }
                         else if(!regex.test(data.email)){
                           toast.error("Email Must contain one special character")
                         }
                         else if(data.email.length<10){
                            toast.error("email Must be minimum 10 character length")
                         }
                          else{
                           toast.success("login successfull");
                          } 
                          console.log(data);
                        }
    return(
        <>
         <div className= {styles.signpage}>
            {/* <div className={styles.left}>
                <div className={styles.round}>
                <div className={styles.image}></div>
                </div>
            </div> */}
            <div className={styles.right}>
                <div className={styles.mini}>
                    <div className={styles.uppage}>Login  to Website</div>
                    <div className={styles.midpage}>
                        <div className={styles.one}>
                            <div className={styles.doll}></div>
                            User login in to website
                        </div>
                        <div  className={styles.two}>
                              <div className={styles.matter}>
                                                        <div className={styles.icon}><i class="fa-solid fa-envelope-circle-check"></i></div>
                                                        <div className={styles.field}><input type="text"   placeholder= " Enter Email" 
                                                        className={styles.box}
                                                        onChange={(e)=>{setData({...data,email:e.target.value})}} >
                             </input></div>
                                                      </div> 
                        </div>
                        <div  className={styles.three}>
                            <div className={styles.matter}>
                                                        <div className={styles.icon}> <i class="fa-solid fa-unlock"></i></div>
                                                        <div className={styles.field}><input type="text"   placeholder= " Enter password " 
                                                        className={styles.box}
                                                        onChange={(e)=>{setData({...data,password:e.target.value})}} >
                             </input></div>
                                                      </div> 
                        </div>
                    </div>
                    <div className={styles.downpage}>
                        <button className={styles.click} onClick={us} >Login
                        </button>
                         {/* <div>if you already signin then click here
                                    <Link to="/mylogin">Login here</Link>  */}

                         {/* </div> */}
                    </div>
                </div>
            </div>
             <div className={styles.left}>
                <div className={styles.round1}>
                <div className={styles.image}></div>
                </div>
            </div>
            </div>
              <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          closeOnClick
          pauseOnHover
          draggable
          theme="dark"
          transition={Bounce}
        />
        </>
    )
}
export default Sad;
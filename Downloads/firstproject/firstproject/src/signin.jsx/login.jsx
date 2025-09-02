import React from "react";
import styles from "./login.module.css";
import "./login.jsx";
import { Link } from "react-router-dom";
import { useState } from "react";
const Login=()=>{
const[data,setData]=useState(
    {username:"",password:""}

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
  
   else{
    return alert("login succesfully");
   }
   console.log(data);
}
    return(
        <>
        {/* <script src="https://kit.fontawesome.com/6488d05229.js" crossorigin="anonymous"></script> */}
      <div className={styles.main}>
              

        <div className={styles.minicon}>
          <div className={styles.submain1}>
            <div className={styles.content}>
              <div className={styles.logo}></div>
              <h1>Adventure start here</h1>
              <h3>create Account to join into our community</h3>
              </div> </div>
        <div className={styles.submain2}>

      
        <div className={styles.one}>
        <div className={styles.logo}></div>
        <h4>hello welcome back!</h4>
        </div>
        <div className={styles.two}>
        <h3>Enter user name:</h3>
            <input type="text" placeholder="username" className={styles.set}
            onChange={(e)=>{setData({...data,username:e.target.value})}}></input>
<h3>Enter password:</h3>
            <input type="password" placeholder="password" className={styles.set}
            onChange={(e)=>{setData({...data,password:e.target.value})}}/>
            <h3>login to your account</h3>
            <button className={styles.submit} onClick={mine}>submit</button>
        </div>
        <div className={styles.three}>
         <div className={styles.logo1}><br></br>
         <i class="fa-brands fa-linkedin"></i>  
        </div>
        <div className={styles.logo1}>
           <i class="fa-brands fa-facebook"></i>   
        </div>
        <div className={styles.logo1}>
           
        </div> 
        </div>
     
        </div>
    </div>
      </div>
       <ul>
                               <li><Link to="/Sign-page">signin</Link></li>
                          </ul> 
                          
        </>
    )
} 
export default Login;
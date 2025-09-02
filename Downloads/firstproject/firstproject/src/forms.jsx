import React from "react";
import "./index.css";
import "./login.jpg";
import { useState } from "react";
const Fun=()=>{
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
      <div className="main">
              

        <div className="minicon">
          <div className="submain1">
            <div className="content">
              <div className="logo"></div>
              <h1>Adventure start here</h1>
              <h3>create Account to join into our community</h3>
              </div> </div>
        <div className="submain2">

      
        <div className="one">
        <div className="logo"></div>
        <h4>hello welcome back!</h4>
        </div>
        <div className="two">
        <h3>Enter user name:</h3>
            <input type="text" placeholder="username" className="set"
            onChange={(e)=>{setData({...data,username:e.target.value})}}></input>
<h3>Enter password:</h3>
            <input type="password" placeholder="password" className="set"
            onChange={(e)=>{setData({...data,password:e.target.value})}}/>
            <h3>login to your account</h3>
            <button className="submit" onClick={mine}>submit</button>
        </div>
        <div className="three">
         <div className="logo1"><br></br>
         <i class="fa-brands fa-linkedin"></i>  
        </div>
        <div className="logo1">
           <i class="fa-brands fa-facebook"></i>   
        </div>
        <div className="logo1">
          <i class="fa-brands fa-google" style="color: #514d1f;"></i>   
        </div> 
        </div>
     

        
    
        </div>
    </div>
      </div>
        </>
    )
} 
export default Fun
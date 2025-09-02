import React  from "react";
import "./sign.css";
import { Link } from "react-router-dom";
import { useState } from "react";
const Signing=()=>{
    const[data,setData]=useState(
        {username:"",password:"",mobilenumber:"",email:""}
    );
    const mine=()=>{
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
        }          
    }
    return(
        <>
        <div className="container">
            <div className="mincon">
                <div className="one">
                    <div className="content1">
                        <div className="pic">
                            <div className="level"></div><br></br>
                            <h2>Welcome to your account!</h2>
                        </div>
                        <div className="matter">
<h3>www.YOUR SITE.COM</h3>
                        </div>
                    </div>
                </div>
                <div className="two">
                    <h2>Signin to your account:</h2>
                    <div className="love"></div>
                    <div className="input">
                        <p>enter your full name:</p>
                    <input type="text" placeholder="full name" className="deg"></input>
                    <p>enter your password:</p>
                    <input type="password" placeholder="password" className="deg"></input>
                    <p>enter your mobile number:</p>
                    <input type="text" placeholder="mobile number" className="deg"></input>
                    <p>enter your email:</p>
                    <input type="text" placeholder="email" className="deg"></input>
                    <button className="sub"  onClick={mine}>Signin</button><br></br>
                    <p>if you dont have account Click here</p> 
                
                    </div>
                    
                    <div className="final">
                        <div className="icon">
                        <i class="fa-brands fa-linkedin"></i>  
                        </div>
                        <div className="icon">
                        <i class="fa-brands fa-facebook"></i>   

                        </div>
                        <div className="icon">
                        <i class="fa-brands fa-google" ></i>   

                        </div>
                    </div>
                </div>
            </div>
        </div>
        <ul>
             <li><Link to="/login-here">Login</Link></li>
        </ul> 
        </>
    )
}
export default Signing; 
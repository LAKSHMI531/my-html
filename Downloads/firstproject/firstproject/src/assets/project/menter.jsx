import React from 'react';
import { useState } from 'react';
import Styles from "./student.module.css";
import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const MenterRegister =()=>{
  const [registeredMenter, setRegisteredMenter] = useState(null);
  const handleLogin = () => {
  if (!registeredMenter) {
    toast.error("Menter doesnot signup");
    return;
  }
  if (mymendata.rollno === registeredMenter.rollno && mymendata.password === registeredMenter.password) {
    toast.success("Login successfull!");
  } else {
    toast.error("Invalid roll number or password");
  }
};
    const [mendata,setMenData]=useState("Login");
   const[mymendata,setMyMenData]=useState(
    {email:"",password:"",rollno:""}
         );
      const mine=()=>{
        const regex = /[-`~!@#$%^&*()_+={}[\]/"';:,.<>?|]/
       const regex1 = /[a-z]/
     const regex2 = /[A-Z]/
     const regex4 = /^[A-Za-z\s]+$/
     const regex3 = /[\d]/  //[0-9]
                      
    //   if(mymendata.username===""){
    //  toast.error("Enter Menter name")
    //    }
    //   else if (!regex4.test(mymendata.username)) {
    //   toast.error("Menter name must contain only letters and spaces!");
    //   return;
    // }

      if(mymendata.rollno===""){
      toast.error("Enter Id")
         }
        else if (!regex3.test(mymendata.rollno)) {
      toast.error("Menter rollnumber must contain only letters and Numbers!");
      return;
    }
     else if (mymendata.email === "") {
    toast.error("Enter email");
  } else if (!mymendata.email.toLowerCase().endsWith("@gmail.com")) {
    toast.error("Email must be a @gmail.com address");
  } else if (mymendata.email.length < 10) {
    toast.error("Email must be at least 10 characters long");
  }
    else if(mymendata.password===""){
toast.error("Enter password")
}
else if(mymendata.password===""){
toast.error("Enter Password")
}else if(mymendata.password.length<9){
toast.error("Password Must be 9 character length")
}else if(!regex1.test(mymendata.password)){
toast.error("Password Must contain one lowercase letter")
}else if(!regex2.test(mymendata.password)){
toast.error("Password Must contain one uppercase letter")
}else if(!regex3.test(mymendata.password)){
toast.error("Password Must contain one number")
}else if(!regex.test(mymendata.password)){
toast.error("Password Must contain one special character")
}                    
else {
   toast.success("SignUp successful!");
setRegisteredMenter({
  rollno: mymendata.rollno,
  password: mymendata.password,
});
setMyMenData({ username: "", email: "", password: "", rollno: "" });
setMenData("Login");
  } console.log(mymendata);
}    
return (
<>
<div className={Styles.main}> 
<div className={Styles.lo}>
<div className={Styles.put}>
<div className={Styles.round}></div>
</div>
</div>
<div className={Styles.right}>
<div className={Styles.wrapper}>
    <div className={Styles.one}>
         <h3 > Menter Portal</h3>
    </div>
    <div className={Styles.two}>
        <div className={Styles.two1}><h4 className={Styles.head}>
{mendata}</h4>
{/* {data==="Login"?<div></div>: <div className={Styles.matter}>
<div className={Styles.icon}><i class="fa-solid fa-user"></i></div>
     <div className={Styles.field}><input
  type="text"
  placeholder="Enter Student Name"
  className={Styles.box}
  value={mydata.username}
  onChange={(e) => {
    setMyData({ ...mydata, username: e.target.value });
  }}
/></div>
</div> } */}
             
<div className={Styles.matter}>
<div className={Styles.icon}><i class="fa-solid fa-user"></i></div>
     <div className={Styles.field}><input type="text"   placeholder= " Enter Id" 
         className={Styles.box}
          value={mymendata.rollno}
 onChange={(e)=>{setMyMenData({...mymendata,rollno:e.target.value})}} >
             </input></div>
</div> 
{mendata==="Login"?<div></div>: <div className={Styles.matter}>
<div className={Styles.icon}><i class="fa-solid fa-envelope-circle-check"></i></div>
     <div className={Styles.field}><input type="text"   placeholder= " Enter Email adress" 
         className={Styles.box}
          value={mymendata.email}
 onChange={(e)=>{setMyMenData({...mymendata,email:e.target.value})}} >
             </input></div>
</div>  }                                   
<div className={Styles.matter}>
<div className={Styles.icon}> <i class="fa-solid fa-unlock"></i></div>
     <div className={Styles.field}><input type="password"   placeholder= " Enter Password" 
         className={Styles.box}
          value={mymendata.password}
 onChange={(e)=>{setMyMenData({...mymendata,password:e.target.value})}} >
             </input></div>
</div>       
</div>
<div className={Styles.two2}>
{mendata==="SignUp"?<div></div>:   <div className={Styles.forgot}>Forgot password?<span>Click here</span></div>
}
</div>
    </div>
    <div className={Styles.three}>
<button  className={`${Styles.su} ${mendata === "Login" ? "gray" : ""}`} onClick={()=>{setMenData("SignUp");mine();}} >
  SignUp</button>  
              <button
  className={`${Styles.su} ${mendata === "SignUp" ? "gray" : ""}`}
  onClick={() => {
    handleLogin();
  }}
>
  Login
</button>

    </div>
    <div></div>
    <div></div>

</div>
</div>
</div>
 <ToastContainer
  style={{ zIndex: 9999 }}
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
)};
export default MenterRegister;
// import { useRef, useState, useEffect } from 'react';
// import { ToastContainer, toast, Bounce } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import './practice.css';

// function Taskf() {
//   const [isLogin, setIsLogin] = useState(true);
//   const [data, setData] = useState({
//     email: '',
//     password: '',
//     image: null,
//     username: ''
//   });

//   const imageRef = useRef(null);

  
// //   useEffect(() => {
// //     const interval = setInterval(() => {
// //       setIsLogin(prev => !prev);
// //     }, 5000);
// //     return () => clearInterval(interval);
// //   }, []);

//   const handleSubmit = () => {
//     const emailRegex = /[a-zA-Z\d]+@[a-zA-Z]+\.[a-z]/;
//     const regexLower = /[a-z]/;
//     const regexUpper = /[A-Z]/;
//     const regexNumber = /\d/;
//     const regexSpecial = /[-`~!@#$%^&*()_+={}\[\]/"';:,.<>?|]/;

//     if (data.email === '') {
//       toast.error('Enter Email');
//     } else if (!emailRegex.test(data.email)) {
//       toast.error('Enter a valid Email');
//     } else if (data.password === '') {
//       toast.error('Enter Password');
//     } else if (data.password.length < 8) {
//       toast.error('Password must be at least 8 characters long');
//     } else if (!regexLower.test(data.password)) {
//       toast.error('Password must contain one lowercase letter');
//     } else if (!regexUpper.test(data.password)) {
//       toast.error('Password must contain one uppercase letter');
//     } else if (!regexNumber.test(data.password)) {
//       toast.error('Password must contain one number');
//     } else if (!regexSpecial.test(data.password)) {
//       toast.error('Password must contain one special character');
//     } else {
//       setTimeout(() => {
//         toast.success(isLogin ? 'Successfully Logged in' : 'Successfully Signed up');
//         console.log(data);
//       }, 1000);
//     }
//   };

//   return (
//     <div className="card">
//       <div className="container1"> <script src="https://kit.fontawesome.com/249bc9e804.js" crossorigin="anonymous"></script>
//         <h2><b>Adventure Starts Here</b></h2>
//         <h>Create account and join our community</h>
//       </div>

//       <div className="container">
//         <div className="im" onClick={() => imageRef.current?.click()}></div>

//         {!isLogin && (
//           <>
//             <input
//               type="text"
//               placeholder="Username"
//               onChange={(e) => setData({ ...data, username: e.target.value })}
//             />
//             <input
//               type="date"
//               placeholder="Date of Birth"
//               onChange={(e) => setData({ ...data, dob: e.target.value })}
//             />
//             <input
//               type="text"
//               placeholder="Address"
//               onChange={(e) => setData({ ...data, address: e.target.value })}
//             />
//           </>
//         )}

//         <input
//           type="text"
//           placeholder="Email"
//           onChange={(e) => setData({ ...data, email: e.target.value })}
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           onChange={(e) => setData({ ...data, password: e.target.value })}
//         />

//         <button onClick={handleSubmit}>{isLogin ? 'Login' : 'Sign Up'}</button>

//         <div className="icon">
//           <i className="fa-brands fa-google"></i>
//           <i className="fa-brands fa-facebook"></i>
//           <i className="fa-brands fa-apple"></i>
//         </div>

//         <p className="switch-form" onClick={() => setIsLogin(!isLogin)}>
//           {isLogin ? 'Don’t have an account? Sign up' : 'Already have an account? Log in'}
//         </p>

//         <ToastContainer
//           position="top-center"
//           autoClose={5000}
//           hideProgressBar={false}
//           closeOnClick
//           pauseOnHover
//           draggable
//           theme="light"
//           transition={Bounce}
//         />
//       </div>
//     {!isLogin && (
//         <div className="empty-panel">
//           <div>
//             <h2>Welcome to Our Community!</h2>
//             <p>We’re excited to have you on board.😊</p>
//             <ul>
//               <li>• Create your profile</li>
//               <li>• Connect with others</li>
//               <li>• Start exploring features</li>
//             </ul>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
// export default Taskf;
// import { useState } from 'react';
import  styles from "./practice.module.css";

//     const [mode, setMode] = useState("login"); // default mode is login
//     return (
//         <div className="container">
//             <div className="header">
//                 <div className="text">{mode === "login" ? "Login" : "Sign Up"}</div>
//                 <div className="underline"></div>
//             </div>
//             <div className="inputs">
//                 {mode === "signup" && (
//                     <div className="input">
//                         <input placeholder='Name' type='text' />
//                     </div>
//                 )}
//                 <div className="input">
//                     <input placeholder='Email' type='email' />
//                 </div>
//                 <div className="input">
//                     <input placeholder='Password' type='password' />
//                 </div>
//             </div>
//             {mode === "login" && (
//                 <div className="forgot-password">
//                     Lost Password? <span>Click me</span>
//                 </div>
//             )}
//             <div className="submit-container">
//                 <div
//                     className={mode === "signup" ? "submit gray" : "submit"}
//                     onClick={() => setMode("signup")}
//                 >
//                     Sign Up
//                 </div>
//                 <div
//                     className={mode === "login" ? "submit gray" : "submit"}
//                     onClick={() => setMode("login")}
//                 >
//                     Login
//                 </div>
//             </div>
//         </div>
//     );
// const Loginpages = () => {
//   return(
//     <>
    {/* <div className={styles.main}>
      <div className={styles.left}></div>
      <div className={styles.right}>
         <div className={styles.mini}> */}
                    {/* <div className={styles.uppage}>Welcome!Please login to continue</div>
                    <div className={styles.midpage}>
                      <div className={styles.one}> </div>
                     <div className={styles.two}></div>
                     <div className={styles.three}></div> */}
                      {/* <div className={styles.top}>
                        <div className={styles.one}> */}
                         
                        {/* </div> */}
                        {/* <div  className={styles.two}> */}
                             {/* <div className={styles.matter}>
                            <div className={styles.icon}><i class="fa-solid fa-envelope-circle-check"></i></div>
                            <div className={styles.field}><input type="text"   placeholder= " Enter Email" 
                            className={styles.box}
                            onChange={(e)=>{setData({...data,email:e.target.value})}} >
 </input></div>
                          </div>  */}
                        {/* </div> */}
                        {/* <div  className={styles.three}>
                              <div className={styles.matter}>
                            <div className={styles.icon}> <i class="fa-solid fa-unlock"></i></div>
                            <div className={styles.field}><input type="text"   placeholder= " Enter password " 
                            className={styles.box}
                            onChange={(e)=>{setData({...data,password:e.target.value})}} >
 </input></div>
                          </div> 
                        </div>
                        </div>
                        <div className={styles.remem}>
                          <div>  <input type="checkbox" name="agree to terms"/>Agree to the terms&Conditions</div>
                          <div></div>
                        </div>
                    </div>
                    <div className={styles.downpage}>
                        <button className={styles.click} onClick={Loginpages} >Sign In
                        </button>
                         <div>if you already signin then click here
                                    {/* <Link to="/mylogin">Login here</Link>  */}
                                    
 {/* <div className={styles.downpage}></div> */}
 const Loginpages = () => {
  return(
    <>
  <div className={styles.main}>
      <div className={styles.left}></div>
      <div className={styles.right}>
         <div className={styles.mini}></div>
  </div>
</div>
    </>
  )
 }

export default Loginpages;
import React, { useState } from 'react';
import axios from 'axios';
import Styles from "./student.module.css";
import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const LoginRegister = () => {
  const [data, setData] = useState("Login");
  const [mydata, setMyData] = useState({
    username: "",
    email: "",
    password: "",
    rollno: ""
  });

  const validateForm = () => {
    const regex = /[-`~!@#$%^&*()_+={}[\]/"';:,.<>?|]/;
    const regex1 = /[a-z]/;
    const regex2 = /[A-Z]/;
    const regex4 = /^[A-Za-z\s]+$/;
    const regex3 = /[\d]/;

    if (mydata.username === "") {
      toast.error("Enter student name");
      return false;
    } else if (!regex4.test(mydata.username)) {
      toast.error("Student name must contain only letters and spaces!");
      return false;
    } else if (mydata.rollno === "") {
      toast.error("Enter rollno");
      return false;
    } else if (!regex3.test(mydata.rollno)) {
      toast.error("Roll number must contain numbers!");
      return false;
    } else if (mydata.email === "") {
      toast.error("Enter email");
      return false;
    } else if (!mydata.email.toLowerCase().endsWith("@gmail.com")) {
      toast.error("Email must be a @gmail.com address");
      return false;
    } else if (mydata.email.length < 10) {
      toast.error("Email must be at least 10 characters long");
      return false;
    } else if (mydata.password === "") {
      toast.error("Enter password");
      return false;
    } else if (mydata.password.length < 9) {
      toast.error("Password must be at least 9 characters");
      return false;
    } else if (!regex1.test(mydata.password)) {
      toast.error("Password must contain one lowercase letter");
      return false;
    } else if (!regex2.test(mydata.password)) {
      toast.error("Password must contain one uppercase letter");
      return false;
    } else if (!regex3.test(mydata.password)) {
      toast.error("Password must contain one number");
      return false;
    } else if (!regex.test(mydata.password)) {
      toast.error("Password must contain one special character");
      return false;
    }
    return true;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    try {
      const res = await axios.post("http://localhost:5000/student/register", mydata);
      toast.success("SignUp successful!");
      setData("Login");
      setMyData({ username: "", email: "", password: "", rollno: "" });
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    }
  };

  const handleLogin = async () => {
    if (!mydata.rollno || !mydata.password) {
      toast.error("Please enter Roll Number and Password");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/student/login", {
        rollno: mydata.rollno,
        password: mydata.password
      });
      toast.success("Login successful!");
      setMyData({ username: "", email: "", password: "", rollno: "" });
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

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
              <h3>Student Portal</h3>
            </div>

            <div className={Styles.two}>
              <div className={Styles.two1}>
                <h4 className={Styles.head}>{data}</h4>

                {data === "Login" ? null : (
                  <div className={Styles.matter}>
                    <div className={Styles.icon}><i className="fa-solid fa-user"></i></div>
                    <div className={Styles.field}>
                      <input
                        type="text"
                        placeholder="Enter Student Name"
                        className={Styles.box}
                        value={mydata.username}
                        onChange={(e) => setMyData({ ...mydata, username: e.target.value })}
                      />
                    </div>
                  </div>
                )}

                <div className={Styles.matter}>
                  <div className={Styles.icon}><i className="fa-solid fa-user"></i></div>
                  <div className={Styles.field}>
                    <input
                      type="text"
                      placeholder="Enter Roll No"
                      className={Styles.box}
                      value={mydata.rollno}
                      onChange={(e) => setMyData({ ...mydata, rollno: e.target.value })}
                    />
                  </div>
                </div>

                {data === "Login" ? null : (
                  <div className={Styles.matter}>
                    <div className={Styles.icon}><i className="fa-solid fa-envelope-circle-check"></i></div>
                    <div className={Styles.field}>
                      <input
                        type="text"
                        placeholder="Enter Email"
                        className={Styles.box}
                        value={mydata.email}
                        onChange={(e) => setMyData({ ...mydata, email: e.target.value })}
                      />
                    </div>
                  </div>
                )}

                <div className={Styles.matter}>
                  <div className={Styles.icon}><i className="fa-solid fa-unlock"></i></div>
                  <div className={Styles.field}>
                    <input
                      type="password"
                      placeholder="Enter Password"
                      className={Styles.box}
                      value={mydata.password}
                      onChange={(e) => setMyData({ ...mydata, password: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className={Styles.two2}>
                {data === "SignUp" ? null : (
                  <div className={Styles.forgot}>Forgot password?<span>Click here</span></div>
                )}
              </div>
            </div>

            <div className={Styles.three}>
              <button
                className={`${Styles.su} ${data === "Login" ? "gray" : ""}`}
                onClick={() => {
                  if (data === "SignUp") {
                    handleRegister();
                  } else {
                    setData("SignUp");
                  }
                }}
              >
                SignUp
              </button>
              <button
                className={`${Styles.su} ${data === "SignUp" ? "gray" : ""}`}
                onClick={() => {
                  if (data === "Login") {
                    handleLogin();
                  } else {
                    setData("Login");
                  }
                }}
              >
                Login
              </button>
            </div>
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
  );
};

export default LoginRegister;

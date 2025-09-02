import { useState } from "react";
import axios from "axios";
const Form=()=>{
    const [UserName,setUserName]=useState("");
    const[UserPassword,setUserPassword]=useState("");
    const UserNamefun=(event)=>{
setUserName(event.target.value);
    }
      const Userpasswordfun=(event)=>{
setUserPassword(event.target.value);
    }
const Submitdata=()=>{
    const myuserdata={
    userName: UserName,
    userPassword:UserPassword
    }
    axios.post("http://localhost:7000/add-user",myuserdata)
    .then((result)=>{
        console.log(result.data);
    }).catch((er)=>{
        console.log(er);
    })
    // console.log(UserName,"",UserPassword);
    console.log(myuserdata);
}
    return(
        <>
        <div className="">
UserName:<input type="text" placeholder="User name" onChange={UserNamefun}></input><br></br>
UserPassword:<input type="password" placeholder="enter password" 
onChange={Userpasswordfun}></input><br></br>
<button onClick={Submitdata}>submit</button>
        </div>
        </>
    )
}
export default Form;
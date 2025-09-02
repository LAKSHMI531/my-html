import React from "react";
import styles from "./eventmanage.module.css";
import {  Link,Outlet,useNavigate } from "react-router-dom";

const About=()=>{
     const Navigation=useNavigate();
        const Detail=()=>{
            Navigation("/details");
        }   
    let arr=[{img:<img src="./m1t.jpg" height="100%" width="100%" />,content:"Marriage Events",matter:
         "Make your Events successfull"
    },
       ,{img:<img src="./b2.jpg" height="100%" width="100%" />,content:"Birthday Parties",
        matter:
         "Make your Events successfull"
       },
       {img:<img src="./h2.jpg" height="100%" width="100%" />,content:"Haldi Event",
        matter:
         "Make your Events successfull"
       },
       {img:<img src="./v1.jpg" height="100%" width="100%" />,content:"Half saree Event",
        matter:
         "Make your Events successfull"
       }];
    return(
        <>
        {/* <h1>this is about us</h1> */}
        <div className={styles.aboutme}>
            <div className={styles.me}>OUR SERVICES</div>
            <div className={styles.you}>
                                 {arr.map((user,index)=>(
                <div className={styles.container} key={user.id}>
                    
                    <div className={styles.round}>

                        <div className={styles.shape}>{user.img}
                

                        </div>
                    </div>
                    <div className={styles.under}>
                        <div className={styles.style}>{user.content}</div>
                        <div className={styles.style1}>{user.matter}</div>
                        </div>
                   
                </div>
                  ))}   
              <div className={styles.us}>ABOUT US
               
              </div>
            </div>
        </div>
        <div className={styles.next }>
        <div className={styles.left}>
            <div className={styles.girl}></div>
        </div>
                <div className={styles.right}>
                    <h1>We Will Give A Very Special Celebration For You</h1>
                    <h3>An event management website is a digital hub for event planning and execution, acting as a
                         centralized platform for managing registration, scheduling, and event logistics. It helps 
                         streamline the entire event lifecycle, from initial planning to post-event analysis. 
                         These websites offer features like registration, ticketing, venue selection</h3>
                     <button className={styles.phone1} onClick={Detail}>Contact us</button> 
                </div>
        </div>
         </>
    )
}
export default About;
import React from "react";
import Styles from "./nav.module.css";
import rangde from "./rangde.mp4";

function Content(){
    return(
        <>
        <div className={Styles.content}>
            <div className={Styles.video}>
            
            <video height="100%" width="100%" controls autoPlay muted loop>
                <source src={rangde} type="video/mp4"></source>
            </video>
            </div>
            <div className={Styles.wish}>
                
            </div>
        </div>
        </>
    )
}
export default Content;
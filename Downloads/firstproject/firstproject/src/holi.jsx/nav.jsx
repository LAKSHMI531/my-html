import React from "react";
import styles from './nav.module.css';

function Nav(){
    return(
        <>
        <div className={styles.navs}>
            <div className={styles.icon}></div>
            <div className={styles.main}>A Joy Of Colours</div>
            <div className={styles.queote}>Life is full of colours</div>
        </div>
        
        </>
    )
}
export default Nav;
import React from "react";
import styles from "./nav.module.css"
function Pic(){
    return(
        <>
        <div className={styles.pics}>
            <div className={styles.baloon}>
                <div className={styles.one}></div>
                <div className={styles.two}></div>
                <div className={styles.three}></div>

            </div>
            <div className={styles.water}>
                <div className={styles.none}></div>
                

            </div>
        </div>
        </>
    )
}
export default Pic;
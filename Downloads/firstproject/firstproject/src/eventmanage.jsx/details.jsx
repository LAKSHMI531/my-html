import React from "react";
import styles from "./forsign.module.css";
 const Details=()=>{
    let arr=[{img:<img src="./m1t.jpg" height="100%" width="100%" />,Decor_cost:40000,id:1,
        More_Info:"Contact No:6355543533",Rating:"⭐⭐⭐⭐⭐"},
        {img:<img src="./m3t.jpg" height="100%" width="100%" />,Decor_cost:50000,id:2,
             More_Info:"Contact No:6355543533",Rating:"⭐⭐⭐"},
        {img:<img src="./m4t.jpg" height="100%" width="100%" />,Decor_cost:30000,id:3,
             More_Info:"Contact No:6355543533",Rating:"⭐⭐⭐⭐"},
        {img:<img src="./v1.jpg" height="100%" width="100%" />,Decor_cost:25000,id:4, 
            More_Info:"Contact No:6355543533",Rating:"⭐⭐⭐⭐"},
        {img:<img src="./v2.jpeg" height="100%" width="100%" />,Decor_cost:40000,id:5,
             More_Info:"Contact No:6355543533",Rating:"⭐⭐⭐⭐⭐"},
        {img:<img src="./v3.jpg" height="100%" width="100%" />,Decor_cost:35000,id:6, 
             More_Info:"Contact No:6355543533",Rating:"⭐⭐⭐"},
        {img:<img src="./h1.jpg" height="100%" width="100%" />,Decor_cost:20000,id:7,
             More_Info:"Contact No:6355543533",Rating:"⭐⭐⭐⭐⭐"},
        {img:<img src="./h2.jpg" height="100%" width="100%" />,Decor_cost:3000,id:8,
             More_Info:"Contact No:6355543533",Rating:"⭐⭐⭐"},
        {img:<img src="./dt1.jpg" height="100%" width="100%" />,Decor_cost:50000,id:9,
             More_Info:"Contact No:6355543533",Rating:"⭐⭐⭐⭐"},
        {img:<img src="./dt2.jpg" height="100%" width="100%" />,Decor_cost:20000,id:10,
             More_Info:"Contact No:6355543533",Rating:"⭐⭐⭐"},
        {img:<img src="./dt3.jpg" height="100%" width="100%" />,Decor_cost:15000,id:11,
             More_Info:"Contact No:6355543533",Rating:"⭐⭐⭐⭐⭐"}];
    return( 
        <>
        <div className={styles.detail}>
             <div className={styles.mininav}>Full details about All the Events</div>
            <div className={styles.item}>
            {arr.map((user,index)=>(
                <div className={styles.image} key={user.id}>
                <div className={styles.images}>{user.img}</div>
                <div className={styles.content}>Decor_cost:{user.Decor_cost}<br></br>Rating:{user.Rating}<br></br>
                More_Info:<br></br>{user.More_Info}</div> 
                </div>
                 ))}  
            </div>
            </div>   
            <div className={styles.end}>"Life is an event. Make it memorable.
Make any occasion unforgettable.
Our business is making memories.<br></br>
Remembered always.
Exclusive events, priceless memories.
Memorable events don't just happen. They happen to be our business."
       <h2 className={styles.col}>THANKYOU FOR CHOOSING OUR WEBSITE❤️❤️</h2></div>
        </>

)
}
export default Details;
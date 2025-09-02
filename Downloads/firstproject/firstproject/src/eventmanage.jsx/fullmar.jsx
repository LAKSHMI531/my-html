import React from "react";
import styles from "./eventmanage.module.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import {  Link,Outlet,useNavigate } from "react-router-dom";
const Marriage=()=>{
    const Navigation=useNavigate();
    const Detail=()=>{
        Navigation("/details");
    }  
    const settings = {
        dots: false,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        speed: 2000,
        autoplaySpeed: 2000,
        cssEase: "linear"
      };
    return(
       <>
           <div className={styles.fortraditional}>
            <div className={styles.marghead}>
                Traditional Wedding
            </div>
            <div className={styles.slide}>
                <div className={styles.one}>
                    <div className={styles.minione}>
                    <Slider {...settings}>
    <div>
        <img src="m1t.jpg" alt="" className={styles.ms1}></img>
    </div>
    <div>
        <img src="m3t.jpg" alt="" className={styles.ms1}></img>
    </div>
    <div>
        <img src="m4t.jpg" alt="" className={styles.ms1}></img>
    </div>
 </Slider>
                    </div>
                </div>
                <div className={styles.two}>
                    <div className={styles.two1}>
                    <div className={styles.forimg} onClick={Detail}>
                      

<Link to="/details"></Link> 
</div>

                    </div>
                    <div className={styles.two2}>
                    <p>Click on image for contact details</p>
                    </div>

                    
                </div>
            </div>
           </div>
           <div className={styles.fortraditional}>
            <div className={styles.marghead}>
                 Destination Wedding
            </div>
            <div className={styles.slide}>
                <div className={styles.one}>
                    <div className={styles.minione}>
                    <Slider {...settings}>
    <div>
        <img src="d2.jpg" alt="" className={styles.ms1}></img>
    </div>
    <div>
        <img src="d3.jpg" alt="" className={styles.ms1}></img>
    </div>
    <div>
        <img src="d4.jpg" alt="" className={styles.ms1}></img>
    </div>
    <div>
        <img src="d5.jpg" alt="" className={styles.ms1}></img>
    </div>
    <div>
        <img src="d6.jpg" alt="" className={styles.ms1}></img>
    </div>
    <div>
        <img src="d7.avif" alt="" className={styles.ms1}></img>
    </div>
 </Slider>
                    </div>
                </div>
                <div className={styles.two}>
                    <div className={styles.two1}>
                    <div className={styles.forimg1} onClick={Detail}>
                      

<Link to="/details"></Link> 
</div>

                    </div>
                    <div className={styles.two2}>
                    <p>Click on image for contact details</p>
                    </div>

                    
                </div>
            </div>
           </div>
           <div className={styles.fortraditional}>
            <div className={styles.marghead}>
                Birthday party Events
            </div>
            <div className={styles.slide}>
                <div className={styles.one}>
                    <div className={styles.minione}>
                    <Slider {...settings}>
    <div>
        <img src="b1.jpg" alt="" className={styles.ms1}></img>
    </div>
    <div>
        <img src="b2.jpg" alt="" className={styles.ms1}></img>
    </div>
    <div>
        <img src="b3.jpg" alt="" className={styles.ms1}></img>
    </div>
 </Slider>
                    </div>
                </div>
                <div className={styles.two}>
                    <div className={styles.two1}>
                    <div className={styles.forimg2} onClick={Detail}>
                      

<Link to="/details"></Link> 
</div>

                    </div>
                    <div className={styles.two2}>
                    <p>Click on image for contact details</p>
                    </div>

                    
                </div>
            </div>
           </div>
           <div className={styles.fortraditional}>
            <div className={styles.marghead}>
                 Half saree function Events
            </div>
            <div className={styles.slide}>
                <div className={styles.one}>
                    <div className={styles.minione}>
                    <Slider {...settings}>
    <div>
        <img src="v1.jpg" alt="" className={styles.ms1}></img>
    </div>
    <div>
        <img src="v2.jpeg" alt="" className={styles.ms1}></img>
    </div>
    <div>
        <img src="v3.jpg" alt="" className={styles.ms1}></img>
    </div>
    <div>
        <img src="v4.jpg" alt="" className={styles.ms1}></img>
    </div>
    
 </Slider>
                    </div>
                </div>
                <div className={styles.two}>
                    <div className={styles.two1}>
                    <div className={styles.forimg3} onClick={Detail}>
                      

<Link to="/details"></Link> 
</div>

                    </div>
                    <div className={styles.two2}>
                    <p>Click on image for contact details</p>
                    </div>

                    
                </div>
            </div>
           </div>
           <div className={styles.fortraditional}>
            <div className={styles.marghead}>
                 Haldi function Events
            </div>
            <div className={styles.slide}>
                <div className={styles.one}>
                    <div className={styles.minione}>
                    <Slider {...settings}>
    <div>
        <img src="h1.jpg" alt="" className={styles.ms1}></img>
    </div>
    <div>
        <img src="h2.jpg" alt="" className={styles.ms1}></img>
    </div>
    <div>
        <img src="h3.jpg" alt="" className={styles.ms1}></img>
    </div>
    
    
 </Slider>
                    </div>
                </div>
                <div className={styles.two}>
                    <div className={styles.two1}>
                    <div className={styles.forimg4} onClick={Detail}>
                      

<Link to="/details"></Link> 
</div>

                    </div>
                    <div className={styles.two2}>
                    <p>Click on image for contact details</p>
                    </div>

                    
                </div>
            </div>
           </div>
           
           
       </>
    )
}
export default Marriage;

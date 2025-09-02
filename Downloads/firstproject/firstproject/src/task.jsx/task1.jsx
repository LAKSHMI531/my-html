import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import styles from "./task.module.css";
const Mean=()=>{
    var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1 ,
      };
    return(
        <>
         <Slider {...settings}>
            <div>
                <img src="barby.jpg" alt=""></img>
            </div>
            <div>
                <img src="barby.jpg" alt=""></img>
            </div>
            <div>
                <img src="barby.jpg" alt=""></img>
            </div>
            <div>
                <img src="barby.jpg" alt=""></img>
            </div>
            <div>
                <img src="barby.jpg" alt=""></img>
            </div>
            <div>
                <img src="barby.jpg" alt=""></img>
            </div>
           
         </Slider>
        </>
    )
    
}
export default Mean
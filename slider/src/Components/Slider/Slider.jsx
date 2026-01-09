import { useRef } from "react";
import Slider from "react-slick";
import "./Slider.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import img1 from "../../assets/img1.avif";
import img2 from "../../assets/img2.jpg";
import img3 from "../../assets/img3.webp";
import img4 from "../../assets/img4.jpg";
import img5 from "../../assets/img5.jpg";

const data = [
  { image: img1 },
  { image: img2 },
  { image: img3 },
  { image: img4 },
  { image: img5 }
];

const Slide = () => {
  const sliderRef = useRef(null);

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 600,
    slidesToShow: 1,       
    slidesToScroll: 1,      
    autoplay: true,         
    autoplaySpeed: 2000     
  };

  return (
    <div className="slider-wrapper">
      <button
        className="arrow left"
        onClick={() => sliderRef.current.slickPrev()}
      >
        &lt;
      </button>

      <button
        className="arrow right"
        onClick={() => sliderRef.current.slickNext()}
      >
        &gt;
      </button>

      <Slider ref={sliderRef} {...settings}>
        {data.map((item, index) => (
          <div key={index} className="slide-card">
            <img src={item.image} alt={`slide-${index}`} />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Slide;
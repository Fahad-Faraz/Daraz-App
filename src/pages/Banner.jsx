import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css"

export default function Banner() {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 1000,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1
  };

  const sliderImages = [
    "https://img.lazcdn.com/us/domino/c0c1d2eb-4911-4b01-a93d-3d0017df0a50_PK-1976-688.jpg_2200x2200q80.jpg_.webp",
    "https://img.lazcdn.com/us/domino/ffa4743e-c867-46e2-aa22-6255f6207046_PK-1976-688.jpg_2200x2200q80.jpg_.webp",
    "https://img.lazcdn.com/us/domino/d27f4536-590e-4e5d-94dc-3c7018965ac4_PK-1976-688.jpg_2200x2200q80.jpg_.webp",
    "https://img.lazcdn.com/us/domino/3d1ec773-34de-43e6-bba0-8dd05d1cb527_PK-1976-688.jpg_2200x2200q80.jpg_.webp",
    "https://img.lazcdn.com/us/domino/e0cd3553-065b-4107-b5ea-5eb9ee8669a3_PK-1976-688.jpg_2200x2200q80.jpg_.webp",
    "https://img.lazcdn.com/us/domino/2ac3fe5f-ac4b-4c93-91a0-ab531de4bfdc_PK-1976-688.jpg_2200x2200q80.jpg_.webp",

  ];

  return (
    <div className="banner-wrapper">
    
      <div className="slider-section">
        <Slider {...settings}>
          {sliderImages.map((img, index) => (
            <div key={index}>
              <img src={img} alt={`Banner ${index}`} className="banner-img" />
            </div>
          ))}
        </Slider>
      </div>

    
      <div className="azadi-sale">
        <img
          src="https://icms-image.slatic.net/images/ims-web/6c85e1ef-3f49-4e14-8942-35283ad3be48.jpg"
          alt=""
        />
      </div>
    </div>
  );
}




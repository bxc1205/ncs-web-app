import { Box } from "@mui/material";
import { useEffect, useState } from "react";

const Carousel = ({images, slideInterval = 3000}) => {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
      const slideTimer = setInterval(() => {
        nextSlide();
      }, slideInterval);

      return () => {
        clearInterval(slideTimer);
      };
    }, [slideInterval]);

    const gotoSlide = (index) => {
        setActiveIndex(index);
    }

    const nextSlide = () => {
        setActiveIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
    }

    return (
      <Box className="carousel">
        <Box className="slides">
          {images.map((image, index) => (
            <Box
              key={index}
              className={`slide ${index === activeIndex ? "active" : ""}`}
            >
              <img style={{ width: "80%" }} src={images[activeIndex]} />
            </Box>
          ))}
        </Box>
        <Box className="dots">
          {images.map((_, index) => (
            <span
              key={index}
              className={`dot ${index === activeIndex ? "active" : ""}`}
              onClick={() => gotoSlide(index)}
            />
          ))}
        </Box>
      </Box>
    );
}

export default Carousel;
import { useEffect, useState } from "react";
import "./Slideshow.css";


export default function Slideshow() {
    const images = [
        "/Screenshot1.png.png",
        "/Screenshot2.png.png",
        "/Screenshot3.png.png",
        "/Screenshot4.png.png",
      ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000); // מתחלף כל 3 שניות

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="slideshow-container">
      <img src={images[index]} alt={`תרומה ${index + 1}`} className="slide-image" />
    </div>
  );
}

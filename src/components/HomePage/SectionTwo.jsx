import React, { useEffect, useRef, useState } from "react";
import Typed from "typed.js";

import img1 from "../../assets/images/Henry-photo.jpg";
import img2 from "../../assets/images/Travel.jpg";
import img3 from "../../assets/images/cool-guy.jpg";
import img4 from "../../assets/images/goofball.jpg";

const images = [img1, img2, img3, img4];

const SectionTwo = () => {
  const typedRef = useRef(null);
  const trackRef = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const slideCount = images.length;

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: ["Frontend Dev", "QA Engineer", "Husband", "Father", "Goofball"],
      typeSpeed: 100,
      backSpeed: 100,
      backDelay: 1200,
      loop: true,
    });

    return () => typed.destroy();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    if (currentIndex === slideCount) {
      track.style.transition = "none";
      setCurrentIndex(0);

      track.offsetHeight;

      track.style.transition = "transform 0.7s ease-in-out";
    }
  }, [currentIndex, slideCount]);

  return (
    <div>
      <div
        id="page"
        className="bg-black text-white h-[calc(100vh-80px)] flex items-center px-20"
      >
        <div className="w-1/2">
          <h1 className="text-[50px] mb-4">Hi, my name is Henry,</h1>

          <p className="text-[70px] leading-tight">
            I'm a{" "}
            <span
              ref={typedRef}
              className="text-black bg-white font-semibold inline-block px-5"
            />
          </p>
        </div>

        <div
          id="carousel"
          className="w-1/2 overflow-hidden flex justify-center"
        >
          <div
            ref={trackRef}
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
            }}
          >
            {[...images, ...images].map((img, index) => (
              <div
                key={index}
                className="w-full flex-shrink-0 flex justify-center px-6"
              >
                <img
                  src={img}
                  alt={`slide-${index}`}
                  className="w-full max-w-[400px] rounded-xl h-[500px] object-cover  mt-30 me-"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionTwo;

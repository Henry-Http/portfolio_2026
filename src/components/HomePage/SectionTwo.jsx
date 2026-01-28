import React, { useEffect, useRef, useState } from "react";
import Typed from "typed.js";

import img1 from "../../assets/images/Henry-photo.png";

const SectionTwo = () => {
  const typedRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: ["Frontend Dev", "QA Engineer"],
      typeSpeed: 100,
      backSpeed: 100,
      backDelay: 1200,
      loop: true,
    });

    return () => typed.destroy();
  }, []);

  return (
    <div>
      <div
        id="page"
        className="bg-black text-white h-[calc(100vh-80px)] flex items-center px-20 overflow-hidden"
      >
        <div className="md:w-1/2 md:z-10">
          <h1 className="md:text-[50px] mb-4 font-bold">
            Hi, my name is Henry,
          </h1>

          <p className="md:text-[70px] leading-tight">
            I'm a{" "}
            <span
              ref={typedRef}
              className="text-black bg-white font-semibold inline-block px-5"
            />
          </p>
        </div>

        {/* Carousel Container */}
        <div
          id="carousel"
          className="hidden  w-1/2 relative md:flex justify-center items-center h-full mt-30"
        >
          <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
            <div className="absolute w-[600px] h-[600px] border-2 border-dashed border-cyan-500/20 rounded-full animate-spin-slow" />

            <div className="absolute w-[480px] h-[480px] border border-fuchsia-500/30 rounded-full animate-spin-reverse">
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-fuchsia-400 rounded-full shadow-[0_0_25px_#d946ef]" />
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-cyan-400 rounded-full shadow-[0_0_25px_#22d3ee]" />
            </div>

            <div
              className="absolute w-[340px] h-[340px] border border-amber-400/20 rounded-full animate-spin-slow"
              style={{ animationDuration: "40s" }}
            >
              <div className="absolute top-1/2 -left-1 w-3 h-3 bg-amber-400 rounded-full shadow-[0_0_15px_#fbbf24]" />
              <div className="absolute top-1/2 -right-1 w-3 h-3 bg-emerald-400 rounded-full shadow-[0_0_15px_#34d399]" />
            </div>

            <div className="absolute w-[300px] h-[300px] bg-blue-600/10 blur-[100px] rounded-full" />
          </div>

          <div className="w-full overflow-hidden z-10">
            <div>
              <div className="w-full flex-shrink-0 flex justify-center px-6">
                <img
                  src={img1}
                  className="w-full max-w-[390px] rounded-2xl h-[500px] object-cover shadow-2xl border-[10px] border-white"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionTwo;

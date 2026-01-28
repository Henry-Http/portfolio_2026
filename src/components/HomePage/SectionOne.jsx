import React from "react";
import logo from "../../assets/images/Henry-okafor-logo.png";
import head from "../../assets/images/Henry-okafor-head.png";

const SectionOne = () => {
  return (
    <div className="">
      <header className="md:fixed top-0 left-0 w-full bg-white z-50 md:flex justify-between items-center">
        <div className="md:flex items-center">
          <img
            className="md:w-[160px] w-[250px] m-auto md:m-0 "
            src={logo}
            alt=""
          />
          <img
            className="hidden md:block md:w-[50px] w-[250px] mb-2 -ms-6"
            src={head}
            alt=""
          />
        </div>
        <div className="">
          <nav className="">
            <ul className="md:flex gap-10 font-medium text-[18px] text-center md:me-10">
              <li>Work</li>
              <li>About</li>
              <li>Playground</li>
              <li>Contact</li>
            </ul>
          </nav>
        </div>
      </header>
    </div>
  );
};

export default SectionOne;

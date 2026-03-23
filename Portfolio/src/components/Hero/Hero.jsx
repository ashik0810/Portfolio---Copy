import React from "react";
import "./Hero.css";
import profile_img from "../../assets/profile_img.svg";

const Hero = () => {
  return (
    <div id="home" className="hero">
      <img src={profile_img} alt="" />
      <h1><span>I'm Muhammad Ashik,</span> full-stack developer based in India.</h1>
      <p>
        I’m a full-stack developer based in India. I build responsive and user-friendly web applications using React and modern JavaScript. I focus on clean UI, performance optimization, and developing real-world solutions that deliver value.
      </p>
      <div className="hero-action">
        <div className="hero-connect"><a className="anchor-link" offset={50} href="#contact">Connect with me</a></div>
        {/* <div className="hero-resume">My resume</div> */}
      </div>
    </div>
  );
};

export default Hero;

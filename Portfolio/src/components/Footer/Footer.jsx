import React from "react";
import "./Footer.css";
import footer_logo from "../../assets/ashik_gpt.png";
import user_icon from "../../assets/user_icon.svg";
const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-top">
        <div className="footer-top-left">
          <img className="footerimg" src={footer_logo} alt="" />
          <p>
            I am a frontend developer from, India with 10 years of experience in
            companies like Microsoft, Tesla and Apple
          </p>
        </div>
        {/* <div className="footer-top-right">
          <div className="footer-email-input">
            <img src={user_icon} alt="" />
            <input type="email" placeholder="Enter your email" />
          </div>
          <div className="footer-subscribe">Connect</div>
        </div> */}
        
        <div className ="footer-right-new">
          <p>Let’s build something amazing together.</p>
        </div>

      </div>
      <hr />
      <div className="footer-bottom">
        <p className="footer-bottom-left">2026 Muhammad Ashik. All rights reserved.</p>
        {/* <div className="footer-bottom-right">
            <p>Term of Services</p>
            <p>Privacy Policy</p>
            <p>Connect with me</p>
        </div> */}
        <div className="footer-my-links">
            <p><a href="https://github.com/ashik0810">Github</a></p>
            <p><a href="https://www.linkedin.com/in/muhammad-ashik-h-b4b2752a1?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app">Linked In</a></p>
            <p><a href="#contact">Contact</a></p>
        </div>
      </div>
    </div>
  );
};

export default Footer;

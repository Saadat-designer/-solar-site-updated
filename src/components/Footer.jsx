import React from 'react';
import { FaFacebookF, FaXTwitter, FaYoutube, FaLinkedinIn } from "react-icons/fa6";
import "./component.css";

const Footer = () => {
  return (
    <footer className='footer'>
      <div className='container'>
        <div className='row mb-5'>
          <div className='col-sm-12 col-md-6 col-lg-6'>
            <div className='footer_title'>
              <h1>Ready To Get <br />Started?</h1>
            </div>
          </div>
          <div className='col-sm-12 col-md-6 col-lg-6'>
            <div className='footer_subscription'>
              <p>Subscribe to our newsletter for the latest solar products, exclusive offers, and energy updates.</p>
              <input type="text" placeholder='Search Here' />
              <button><a href="#">Subscribe</a></button>
            </div>
          </div>
        </div>
        <div className='row'>
          <div className='col-sm-6 col-md-2 col-lg-2'>
            <div className='footer_logo'>
              <img src="/logo.png" alt="" />
            </div>
          </div>
          <div className='col-sm-6 col-md-2 col-lg-2'>
            <div className='footer_content'>
              <h6>Products</h6>
              <ul>
                <li><a href="#">Huawei</a></li>
                <li><a href="#">Sungrow</a></li>
                <li><a href="#">Aip Solar</a></li>
                <li><a href="#">Goodwe</a></li>
                <li><a href="#">Solis</a></li>
                <li><a href="#">Pylontech</a></li>
              </ul>
            </div>
          </div>
          <div className='col-sm-6 col-md-2 col-lg-2'>
            <div className='footer_content'>
              <h6>About us</h6>
              <ul>
                <li><a href="#"></a></li>
                <li><a href="#"></a></li>
              </ul>
            </div>
          </div>
          <div className='col-sm-6 col-md-2 col-lg-2'>
            <div className='footer_content'>
              <h6>News</h6>
              <ul>
                <li><a href="#"></a></li>
                <li><a href="#"></a></li>
                <li><a href="#"></a></li>
              </ul>
            </div>
          </div>
          <div className='col-sm-6 col-md-2 col-lg-2'>
            <div className='footer_content'>
              <h6>Contact Us</h6>
              <ul>
                <li><a href="#"></a></li>
                <li><a href="#"></a></li>
                <li><a href="#"></a></li>
              </ul>
            </div>
          </div>
          <div className='col-sm-6 col-md-2 col-lg-2'>
            <div className='footer_content'>
              <h6>Solution</h6>
              <ul>
                <li><a href="#"></a></li>
                <li><a href="#"></a></li>
              </ul>
           
            </div>
          </div>
        </div>
        <div className='row mt-3'>
          <div className='col-sm-12 col-md-4 col-lg-4'>
            <div className='footer_pro'>
              <p>© 2026 All Rights Reserved. Premium Solar Products.</p>
            </div>
          </div>
          <div className='col-sm-12 col-md-4 col-lg-4'>
            <div className='footer_socials'>
              <a href=""><FaFacebookF/></a>
              <a href=""><FaXTwitter/></a>
              <a href=""><FaYoutube/></a>
              <a href=""><FaLinkedinIn/></a>
            </div>
          </div>
           <div className='col-sm-12 col-md-4 col-lg-4'>
            <div className='footer_socials'>
              <p>Policy</p>
              <p>Cookies</p>
              <p>Sitemap</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
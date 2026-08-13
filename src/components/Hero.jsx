import React from 'react';
import "./component.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="row">
          <div className="col-6 hero-text">
            <div className="brand-logo anim-up delay-1">
              <img src="/sungrow.png" alt="" />
            </div>
            <h2>
              <span className="anim-up delay-2">Enhance your energy</span> <br />
              <span className="anim-up delay-3">efficiency and profit with</span> <br />
              <span className="anim-up delay-4">cur cutting edge</span> <br />
              <span className="anim-up delay-5">products.</span>
            </h2>
            <button className="explore-btn anim-up delay-6">
              <span className="btn-text">Explore All</span>
              <span className="btn-arrow">→</span>
            </button>
          </div>

          <div className="col-6 hero-image">
            <img className="anim-up delay-2" src="/sungrow1.png" alt="Huawei Inverters" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
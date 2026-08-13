import React from 'react';
import "./component.css";

const Explore = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="row">
          <div className="col-6 hero-text">
            <div className="brand-logo anim-up delay-1">
              <img src="/goodwe.png" alt="" />
            </div>
            <h2>
              <span className="anim-up delay-2">Comfort and savings with</span> <br />
              <span className="anim-up delay-3">Goodwe residential inverters</span> <br />
            </h2>
            <button className="explore-btn anim-up delay-6">
              <span className="btn-text">Explore All</span>
              <span className="btn-arrow">→</span>
            </button>
          </div>

          <div className="col-6 hero-image">
            <img className="anim-up delay-2" src="/goodwe1.png" alt="Huawei Inverters" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Explore;
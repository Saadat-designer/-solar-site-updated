import React from 'react';
import "./component.css";

const Resource = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="row">
          <div className="col-6 hero-text">
            <div className="brand-logo anim-up delay-1">
              <img src="/pylon.png" alt="" />
            </div>
            <h2>
              <span className="anim-up delay-2">Commercial & Industrial</span> <br />
              <span className="anim-up delay-3">One-Fits-All Solution</span> <br />
            </h2>
            <button className="explore-btn anim-up delay-6">
              <span className="btn-text">Explore All</span>
              <span className="btn-arrow">→</span>
            </button>
          </div>

          <div className="col-6 hero-image">
            <img className="anim-up delay-2" src="/pylontech1.png" alt="Huawei Inverters" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resource;
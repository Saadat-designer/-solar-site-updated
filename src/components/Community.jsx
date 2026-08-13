import React from 'react';
import "./component.css";

const Community = () => {
  return (
    <section className="community">
      <div className="container">
        <div className="row">
          <div className="col-6 community-text">
            <div className="brand-logo">
              <span className="logo-icon">🔥</span>
              <span className="logo-name">HUAWEI</span>
            </div>
            <h2>
              Commercial & Industrial <br />
              One-Fits-All Solution
            </h2>
            <button className="explore-btn">Explore All</button>
          </div>

          <div className="col-6 community-image">
            <img src="/images/inverters.png" alt="Huawei Inverters" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;
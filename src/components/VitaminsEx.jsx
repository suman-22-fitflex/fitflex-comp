import React from 'react';

function VitaminsEx({ showSection }) {
  return (
    <section id="vitaminsEx">
      <h2>Vitamins & Minerals</h2>
      <div className="card-grid">
        <div className="card">
          <img src="https://emeals-menubuilder.s3.amazonaws.com/v1/recipes/589746/pictures/large_spinach-apple-strawberry-blueberry-salad.jpg" alt="" />
          <h3>Spinach & Kale Salad</h3>
          <p>Iron, vitamin K & antioxidants.</p>
        </div>
        <div className="card">
          <img src="https://cff2.earth.com/uploads/2023/10/11185058/citrus-fruits_1medium.jpg" alt="" />
          <h3>Citrus Fruits</h3>
          <p>Vitamin C boost immunity.</p>
        </div>
        <div className="card">
          <img src="https://assets.heartfoundation.org.nz/images/nutrition/page-heros/nuts-and-seeds-hero.jpg?mtime=1669000908" alt="" />
          <h3>Nuts & Seeds</h3>
          <p>Minerals, healthy fats.</p>
        </div>
      </div>
      <button className="back-btn" onClick={() => showSection('nutrition')}>Back</button>
    </section>
  );
}

export default VitaminsEx;

import React from 'react';

function BalancedEx({ showSection }) {
  return (
    <section id="balancedEx">
      <h2>Balanced Diet Items</h2>
      <div className="card-grid">
        <div className="card">
          <img src="https://gimmesomegrilling.com/wp-content/uploads/2021/05/Grilled-Chicken-Salad-Recipe-Square.jpg" alt="" />
          <h3>Grilled Chicken Salad</h3>
          <p>Protein & veggies for balanced meal.</p>
        </div>
        <div className="card">
          <img src="https://thecozyapron.com/wp-content/uploads/2013/01/quinoa-bowl_01-06-13_1_ca.jpg" alt="" />
          <h3>Quinoa Bowl</h3>
          <p>Complex carbs, fiber, vitamins.</p>
        </div>
        <div className="card">
          <img src="https://i.ytimg.com/vi/WjAMgD8e02A/sddefault.jpg" alt="" />
          <h3>Mixed Fruit Smoothie</h3>
          <p>Vitamins, antioxidants, hydration.</p>
        </div>
        <div className="card">
          <img src="https://vanillacrunnch.com/wp-content/uploads/2016/06/gmu%CC%88es99.jpg" alt="" />
          <h3>OatsMilkFruit</h3>
          <p>High fiber, supports digestion</p>
        </div>
      </div>
      <button className="back-btn" onClick={() => showSection('nutrition')}>Back</button>
    </section>
  );
}

export default BalancedEx;

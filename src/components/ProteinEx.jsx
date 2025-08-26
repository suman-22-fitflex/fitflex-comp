import React from 'react';

function ProteinEx({ showSection }) {
  return (
    <section id="proteinEx">
      <h2>High Protein Meals</h2>
      <div className="card-grid">
        <div className="card">
          <img src="https://i.guim.co.uk/img/media/352fcb591bc9fd92f97f51913724b0530bebe3e5/0_2429_3567_2139/master/3567.jpg?width=1200&height=900&quality=85&auto=format&fit=crop&s=f5872b12dae2f74cdc36b74bcbb16db0" alt="" />
          <h3>Egg Omelette</h3>
          <p>High-quality protein breakfast.</p>
        </div>
        <div className="card">
          <img src="https://cdn-prod.medicalnewstoday.com/content/images/articles/323/323169/greek-yoghurt-in-bowl.jpg" alt="" />
          <h3>Greek Yogurt</h3>
          <p>Protein-rich snack.</p>
        </div>
        <div className="card">
          <img src="https://www.allrecipes.com/thmb/2V4L9ErjJjvLAN-uT8pgcEmgPnM=/0x512/filters:no_upscale():max_bytes(150000):strip_icc()/AR-25871-grilled-fish-steaks-ddmfs-4x3-beauty-081464b5cffb4d27b3471064fd88b520.jpg" alt="" />
          <h3>Grilled Fish</h3>
          <p>Lean protein for dinner.</p>
        </div>
      </div>
      <button className="back-btn" onClick={() => showSection('nutrition')}>Back</button>
    </section>
  );
}

export default ProteinEx;

import React from 'react';

function StrengthEx({ showSection }) {
  return (
    <section id="strengthEx">
      <h2>Strength Training Exercises</h2>
      <div className="card-grid">
        <div className="card">
          <img src="https://www.shutterstock.com/image-vector/man-doing-sumo-barbell-deadlifts-600nw-2034318965.jpg" alt="" />
          <h3>Deadlifts</h3>
          <p>8–12 reps × 3 sets</p>
        </div>
        <div className="card">
          <img src="https://www.shutterstock.com/image-vector/man-doing-barbell-bench-press-600nw-1841766727.jpg" alt="" />
          <h3>Bench Press</h3>
          <p>8–12 reps × 3 sets</p>
        </div>
        <div className="card">
          <img src="https://static.vecteezy.com/system/resources/previews/006/417/726/non_2x/man-doing-pull-ups-exercise-flat-illustration-isolated-on-white-background-free-vector.jpg" alt="" />
          <h3>Pull-Ups</h3>
          <p>6–10 reps × 3 sets</p>
        </div>
      </div>
      <button className="back-btn" onClick={() => showSection('workouts')}>Back</button>
    </section>
  );
}

export default StrengthEx;

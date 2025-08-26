import React from 'react';

function CardioEx({ showSection }) {
  return (
    <section id="cardioEx">
      <h2>Cardio Blast Exercises</h2>
      <div className="card-grid">
        <div className="card">
          <img src="https://static.vecteezy.com/system/resources/thumbnails/005/178/357/small/woman-doing-in-and-out-jack-exercise-flat-illustration-isolated-on-white-background-free-vector.jpg" alt="" />
          <h3>Jumping Jacks</h3>
          <p>30–45 sec × 3 sets</p>
        </div>
        <div className="card">
          <img src="https://thumbs.dreamstime.com/b/woman-doing-high-knees-front-knee-lifts-run-woman-doing-high-knees-front-knee-lifts-run-jog-spot-exercise-flat-vector-229763035.jpg" alt="" />
          <h3>High Knees</h3>
          <p>30–45 sec × 3 sets</p>
        </div>
        <div className="card">
          <img src="https://media.istockphoto.com/id/1155709302/vector/woman-doing-exercise-with-speed-jumping-rope-in-3-step.jpg?s=612x612&w=0&k=20&c=ngYTvm19gNt1AhaWlCzn0xQ8yzTZ1_GfY9H_qzkR3Ro=" alt="" />
          <h3>Jump Rope</h3>
          <p>1–2 min × 3 sets</p>
        </div>
      </div>
      <button className="back-btn" onClick={() => showSection('workouts')}>Back</button>
    </section>
  );
}

export default CardioEx;

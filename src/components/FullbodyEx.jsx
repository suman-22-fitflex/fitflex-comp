import React from 'react';

function FullbodyEx({ showSection }) {
  return (
    <section id="fullbodyEx">
      <h2>Full Body Exercises</h2>
      <div className="card-grid">
        <div className="card">
          <img src="https://media.istockphoto.com/id/1279649060/vector/woman-burpee-exercise.jpg?s=612x612&w=0&k=20&c=9XmRxVQ9HOO1bZvwmrSsW8zvlUT8tcEq_rWFE4wW8v8=" alt="" />
          <h3>Burpees</h3>
          <p>Procedure: Squat → Plank → Push-Up → Jump<br />Reps: 10–12 × 3 sets</p>
        </div>
        <div className="card">
          <img src="https://www.shutterstock.com/image-vector/woman-doing-bodyweight-squats-exercise-600nw-1985220485.jpg" alt="" />
          <h3>Squats</h3>
          <p>Procedure: Lower hips → Push through heels<br />Reps: 15–20 × 3 sets</p>
        </div>
        <div className="card">
          <img src="https://static.vecteezy.com/system/resources/thumbnails/000/639/920/small_2x/pushups.jpg" alt="" />
          <h3>Push-Ups</h3>
          <p>Procedure: Plank → Lower chest → Push up<br />Reps: 10–15 × 3 sets</p>
        </div>
        <div className="card">
          <img src="https://media.istockphoto.com/id/957699448/vector/step-of-doing-the-mountain-climber-exercise-by-healthy-woman.jpg?s=612x612&w=0&k=20&c=VNul5Y5u4xaNBFhfXl2MxeWXek3jUwEAC4_axjLgQos=" alt="" />
          <h3>Mountain Climbers</h3>
          <p>Procedure: Plank, alternate knees to chest<br />Time: 30–45 sec × 3 sets</p>
        </div>
        <div className="card">
          <img src="https://www.shutterstock.com/image-vector/man-doing-dumbbell-walking-lunges-600nw-2048783186.jpg" alt="" />
          <h3>Lunges</h3>
          <p>Procedure: Step forward → Lower → Push back → Switch legs<br />Reps: 12 per leg × 3 sets</p>
        </div>
        <div className="card">
          <img src="https://media.istockphoto.com/id/1204463032/vector/woman-doing-plank-exercise-on-blue-mat-with-stopclock-symbol-over-her-head.jpg?s=612x612&w=0&k=20&c=gmOmI8TkKt9deB1Mh3pAAA8DWBPVc7QBIdMh9r0NAQ8=" alt="" />
          <h3>Plank Variations</h3>
          <p>Procedure: Standard/Side Plank<br />Hold: 30–60 sec × 3 sets</p>
        </div>
      </div>
      <button className="back-btn" onClick={() => showSection('workouts')}>Back</button>
    </section>
  );
}

export default FullbodyEx;

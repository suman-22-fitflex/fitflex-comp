import React, { useState } from 'react';

function BMI() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [result, setResult] = useState('');

  const calculateBMI = () => {
    if (weight && height) {
      const h = height / 100;
      const bmi = (weight / (h * h)).toFixed(2);
      setResult(`Your BMI: ${bmi}`);
    } else {
      alert('Please enter both weight and height');
    }
  };

  return (
    <section id="bmi">
      <h2>BMI Calculator</h2>
      <div className="bmi-container">
        <input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={e => setWeight(e.target.value)}
        />
        <input
          type="number"
          placeholder="Height (cm)"
          value={height}
          onChange={e => setHeight(e.target.value)}
        />
        <button onClick={calculateBMI}>Calculate BMI</button>
        <div className="result">{result}</div>
      </div>
    </section>
  );
}

export default BMI;

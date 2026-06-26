import React, { useState } from 'react';

const Functional = () => {
  const [count, setCount] = useState(0);

  const counter = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <h1>Functional Components</h1>
      <h2>{count}</h2>
      <button onClick={counter}>Increment</button>
    </div>
  );
};

export default Functional;
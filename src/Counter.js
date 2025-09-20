import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  // Increment function
  const increment = () => {
    setCount(count + 1);
  };

  // Decrement function (prevents going below 0)
  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  // Reset function
  const reset = () => {
    setCount(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter: {count}</h1>
      <button onClick={increment} style={{ margin: "5px" }}>+</button>
      <button onClick={decrement} style={{ margin: "5px" }}>-</button>
      <button onClick={reset} style={{ margin: "5px" }}>Reset</button>
    </div>
  );
}

export default Counter;

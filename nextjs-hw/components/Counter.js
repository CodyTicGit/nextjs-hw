'use client';

import { useState } from 'react';

export default function Counter({ incrementBy, buttonColor }) {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    const nextValue = count + incrementBy;
    if (nextValue > 10) {
      setCount(0);
    } else {
      setCount(nextValue);
    }
  };

  return (
    <div style={{ margin: '1rem 0', padding: '1rem', border: '1px solid #ccc' }}>
      <p>Current Count: <strong>{count}</strong></p>
      <button
        onClick={handleIncrement}
        style={{
          backgroundColor: buttonColor,
          color: '#fff',
          padding: '8px 16px',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        +{incrementBy}
      </button>
    </div>
  );
}
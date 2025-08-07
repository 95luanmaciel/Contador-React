import React, { useState } from 'react';
import './App.css';

function App() {
  const [contador, setContador] = useState(0);

  return (
    <div className="container">
      <h1>Contador Simples</h1>
      <h2>{contador}</h2>
      <div className="buttons">
        <button onClick={() => setContador(contador - 1)}>-</button>
        <button onClick={() => setContador(contador + 1)}>+</button>
      </div>
    </div>
  );
}

export default App;

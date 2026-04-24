import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  function handleIncrement() {
    setCount(prev => prev + 1);
  }
  function handleDecrement() {
    setCount(prev => prev - 1);
  }
  return (
    <>
    <h1>Counter App</h1>
    <p>count: {count}</p>
    <button onClick={handleIncrement}>Increment</button>
    <button onClick={handleDecrement}>Decrement</button>
    </>
  )
}

export default App

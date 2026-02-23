import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import '../App.css'
import { decrement, increment, resetValue, incrementByNumber } from '../redux/features/counterSlice';

function Counter() {
  const countValue = useSelector((state)=>state.counter.value)
  const dispatch = useDispatch()
  const [inputValue, setInputValue] = useState(0)
  return (
    <div className="container">
      <Link to="/" className="back-link">&larr; Back to Dashboard</Link>
      <h1>Redux Counter</h1>
      <div className="counter-card">
        <h2 className="count">{countValue}</h2>
        <div className="buttons">
          <button onClick={()=>dispatch(decrement())}>- Decrement</button>
          <button onClick={()=>dispatch(resetValue())}>Reset</button>
          <button onClick={()=>dispatch(increment())}>+ Increment</button>
        </div>
        <div className="input-group">
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(Number(e.target.value))}
          />
          <button onClick={()=>dispatch(incrementByNumber(inputValue))}>Increment by number</button>
        </div>
      </div>
    </div>
  );
}

export default Counter

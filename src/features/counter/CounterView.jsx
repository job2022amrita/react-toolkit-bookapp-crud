import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, reset } from "./counterSlice";

const CounterView = () => {
  const count = useSelector((state) => state.counter.count);
  //console.log(count);
  const dispatch = useDispatch();
  return (
    <>
      <h2>Count: {count}</h2>
      <button onClick={() => {dispatch(increment())}} className="btn">Increment</button>
      <button onClick={() => {dispatch(decrement())}} className="btn">Decrement</button>
      <button onClick={() => {dispatch(reset())}} className="btn">Reset</button>
    </>
  );
};


export default CounterView;


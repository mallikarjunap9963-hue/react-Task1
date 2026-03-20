import { useState } from "react";
import ChildButton from "./Child";
import "../App.css";

const Parent = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div className="container">
      <h2>Count: {count}</h2>
      <ChildButton onClick={handleClick} />
    </div>
  );
};

export default Parent;
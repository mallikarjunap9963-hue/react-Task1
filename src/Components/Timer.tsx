const Timer = () => {
  const hour = new Date().getHours();

  return (
    <div>
      <h1>question 3</h1>
      {hour < 12 ? <h2>Good Morning</h2> : <h2>Good Evening</h2>}
    </div>
  );
};

export default Timer;
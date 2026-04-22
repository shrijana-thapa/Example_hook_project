export const NormalVariable = () => {
  let count = 0;
  console.log('render, count =', count);
  const handleClick = () => {
    count++;
    console.log('clicked, count =', count);
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={handleClick}>Increment</button>
    </div>
  );
};

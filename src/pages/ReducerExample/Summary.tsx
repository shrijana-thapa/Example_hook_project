export const Summary = ({ count }: { count: number }) => {
  console.log('Summary render');
  return (
    <div>
      <h2>Summary Page</h2>
      <p>This is the summary page.</p>
      <p>Count: {count}</p>
    </div>
  );
};

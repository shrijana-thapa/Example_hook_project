import { useState } from 'react';
import { ChildComponent } from './ChildComponent';

export const ParentComponent = () => {
  console.log('parent render');
  const [count, setCount] = useState(0);
  return (
    <div>
      <h2>Parent Component</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <ChildComponent />
    </div>
  );
};

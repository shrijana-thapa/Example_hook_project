import { useEffect, useLayoutEffect, useMemo, useState } from 'react';

export const HookOrder = () => {
  console.log('🔹 Component render START');
  // 1. useState
  const [count, setCount] = useState(() => {
    console.log('1️⃣ useState initializer');
    return 0;
  });

  // 2. useMemo
  const doubled = useMemo(() => {
    console.log('2️⃣ useMemo runs');
    return count * 2;
  }, [count]);

  // 3. useLayoutEffect
  useLayoutEffect(() => {
    console.log('3️⃣ useLayoutEffect runs');

    return () => {
      console.log('❌ useLayoutEffect cleanup');
    };
  }, [count]);

  // 4. useEffect
  useEffect(() => {
    console.log('4️⃣ useEffect runs');

    return () => {
      console.log('❌ useEffect cleanup');
    };
  }, [count]);

  console.log('🔹 Component render END');

  return (
    <div>
      <p>Count: {count}</p>
      <p>Doubled: {doubled}</p>

      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
};

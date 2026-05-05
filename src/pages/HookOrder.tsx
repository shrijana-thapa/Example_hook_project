import { useState, useEffect, useMemo } from 'react';

export default function SimpleHookOrder() {
  console.log('🔹 Render START');

  // 1️⃣ useState
  const [count, setCount] = useState(() => {
    console.log('1️⃣ useState initializer');
    return 0;
  });

  // 2️⃣ useMemo
  const doubled = useMemo(() => {
    console.log('2️⃣ useMemo');
    return count * 2;
  }, [count]);

  if (count > 0) {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
      console.log('🚨 Conditional useEffect (BROKEN)');
    }, []);
  }

  // 3️⃣ useEffect
  useEffect(() => {
    console.log('3️⃣ useEffect');

    return () => {
      console.log('❌ useEffect cleanup');
    };
  }, [count]);

  console.log('🔹 Render END');

  return (
    <div>
      <p>Count: {count}</p>
      <p>Doubled: {doubled}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

import {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
  useContext,
  createContext,
} from 'react';

const DemoContext = createContext('Default');

export const HookOrderDemo = () => {
  console.log('🔹 Component render START');

  // 1️⃣ useContext
  const value = useContext(DemoContext);
  console.log('1️⃣ useContext:', value);

  // 2️⃣ useState
  const [count, setCount] = useState(() => {
    console.log('2️⃣ useState initializer');
    return 0;
  });

  // if (count > 0) {
  //   // eslint-disable-next-line react-hooks/rules-of-hooks
  //   useEffect(() => {
  //     console.log('🚨 Conditional useEffect (BROKEN)');
  //   }, []);
  // }

  // 3️⃣ useRef
  const ref = useRef(null);
  console.log('3️⃣ useRef');

  // 4️⃣ useMemo
  const doubled = useMemo(() => {
    console.log('4️⃣ useMemo');
    return count * 2;
  }, [count]);

  // 5️⃣ useCallback
  const handleClick = useCallback(() => {
    console.log('5️⃣ Button clicked');
    setCount((c) => c + 1);
  }, []);

  // 6️⃣ useEffect (correct one)
  useEffect(() => {
    console.log('6️⃣ useEffect');

    return () => {
      console.log('❌ useEffect cleanup');
    };
  }, [count]);

  console.log('🔹 Component render END');

  return (
    <div ref={ref}>
      <h3>Hook Order Demo</h3>
      <p>Context: {value}</p>
      <p>Count: {count}</p>
      <p>Doubled: {doubled}</p>

      <button onClick={handleClick}>Increment</button>
    </div>
  );
};

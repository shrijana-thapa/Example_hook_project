import { useEffect } from 'react';

export const ChildComponent = () => {
  console.log('child render');
  useEffect(() => {
    console.log('child useEffect');
  }, []);
  console.log('child render end');
  return <div> child component</div>;
};

import { useEffect, useReducer } from 'react';
import { Summary } from './Summary';
import { Checkout } from './Checkout';

type State = {
  count: number;
  status: string;
};
type Action = { type: 'increment' } | { type: 'setStatus'; payload: string };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'increment':
      return { ...state, count: state.count + 1 };

    case 'setStatus':
      return { ...state, status: action.payload };

    default:
      return state;
  }
}

export const Parent = () => {
  console.log('parent render');

  const [state, dispatch] = useReducer(reducer, { count: 0, status: 'idle' });

  useEffect(() => {
    dispatch({ type: 'increment' });
    dispatch({ type: 'setStatus', payload: 'updated from useEffect' });
  }, []);
  return (
    <div>
      <h2>Parent Component</h2>
      <button onClick={() => dispatch({ type: 'increment' })}>Update</button>
      <Summary count={state.count} />
      <Checkout status={state.status} />
    </div>
  );
};

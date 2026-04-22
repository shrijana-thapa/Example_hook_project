import React from 'react';

// export const Checkout = ({ status }: { status: string }) => {
//   console.log('Checkout render');

//   return (
//     <div style={{ background: 'lightgreen', padding: '10px' }}>
//       Checkout: {status}
//     </div>
//   );
// };

export const Checkout = React.memo(function Checkout({
  status,
}: {
  status: string;
}) {
  console.log('Checkout render');

  return (
    <div style={{ background: 'lightgreen', padding: '10px' }}>
      Checkout: {status}
    </div>
  );
});

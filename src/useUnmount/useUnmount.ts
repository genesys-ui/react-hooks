import * as React from 'react';

export const useUnmount = (fn: () => void) => {
  React.useEffect(() => {
    return fn;
  }, []);
};

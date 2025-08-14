import * as React from 'react';

export const useUpdateEffect: typeof React.useEffect = (effect, deps) => {
  const isMounted = React.useRef(false);

  // for react-refresh
  React.useEffect(() => {
    return () => {
      isMounted.current = false;
    };
  }, []);

  React.useEffect(() => {
    if (!isMounted.current) {
      isMounted.current = true;
    } else {
      return effect();
    }
  }, deps);
};

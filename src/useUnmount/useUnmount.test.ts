import { describe, expect, test, vi } from 'vitest';
import { renderHook } from '@testing-library/react';

import { useUnmount } from './useUnmount';

describe('hooks', () => {
  describe('useUnmount', () => {
    test('callback called on unmount', () => {
      const fn = vi.fn();
      const { unmount } = renderHook(() => useUnmount(fn));

      expect(fn).toBeCalledTimes(0);
      unmount();
      expect(fn).toBeCalledTimes(1);
    });
  });
});

import { describe, expect, test, vi } from 'vitest';
import { renderHook } from '@testing-library/react';

import { useUpdateEffect } from './useUpdateEffect';

describe('hooks', () => {
  describe('useUpdateEffect', () => {
    test('test simple case', () => {
      const fn = vi.fn();
      const { rerender } = renderHook(
        ({ dep = 'something' }) => useUpdateEffect(fn, [dep]),
        {
          initialProps: { dep: 'something' },
        },
      );

      expect(fn).toBeCalledTimes(0);
      rerender({ dep: 'update' });
      expect(fn).toBeCalledTimes(1);
      rerender({ dep: 'another update' });
      expect(fn).toBeCalledTimes(2);
    });
  });
});

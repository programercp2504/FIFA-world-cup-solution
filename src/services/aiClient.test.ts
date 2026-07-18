import { describe, expect, it } from 'vitest';
import { sanitizeQuestion } from './aiClient';

describe('sanitizeQuestion', () => {
  it('removes angle brackets and normalizes whitespace', () => {
    expect(sanitizeQuestion('  <script>  gate   status </script> ')).toBe('script gate status /script');
  });
  it('limits oversized input', () => {
    expect(sanitizeQuestion('x'.repeat(700))).toHaveLength(500);
  });
});

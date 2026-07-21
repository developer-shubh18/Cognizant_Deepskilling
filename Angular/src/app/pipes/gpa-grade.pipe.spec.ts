import { GpaGradePipe } from './gpa-grade.pipe';

describe('GpaGradePipe (Hands-On 10 Unit Tests)', () => {
  let pipe: GpaGradePipe;

  beforeEach(() => {
    pipe = new GpaGradePipe();
  });

  it('should transform 3.95 GPA to A+ Summa Cum Laude', () => {
    const result = pipe.transform(3.95);
    expect(result).toContain('A+');
    expect(result).toContain('Summa Cum Laude');
  });

  it('should transform 3.6 GPA to A- Cum Laude', () => {
    const result = pipe.transform(3.6);
    expect(result).toContain('A-');
    expect(result).toContain('Cum Laude');
  });

  it('should transform 2.2 GPA to Academic Warning', () => {
    const result = pipe.transform(2.2);
    expect(result).toContain('F');
    expect(result).toContain('Academic Warning');
  });

  it('should return N/A for NaN or invalid GPA', () => {
    expect(pipe.transform(NaN)).toBe('N/A');
  });
});

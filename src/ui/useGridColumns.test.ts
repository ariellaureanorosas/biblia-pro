import { describe, expect, it } from 'vitest';
import { chooseGridColumns } from './useGridColumns';

const base = { gap: 4, rowGap: 4, minW: 44, minH: 34 };

describe('chooseGridColumns', () => {
  it('66 livros em área larga viram 11 colunas x 6 linhas cheias', () => {
    // Largura comporta 12 colunas, mas 11 fecha a grade sem células vazias.
    expect(chooseGridColumns({ ...base, count: 66, width: 600, height: 400 })).toBe(11);
  });

  it('respeita o máximo que cabe na largura', () => {
    expect(chooseGridColumns({ ...base, count: 66, width: 200, height: 400 })).toBeLessThanOrEqual(4);
  });

  it('poucos itens não passam da quantidade de itens', () => {
    expect(chooseGridColumns({ ...base, count: 3, width: 1000, height: 400 })).toBe(3);
    expect(chooseGridColumns({ ...base, count: 1, width: 1000, height: 400 })).toBe(1);
  });

  it('altura apertada prefere menos linhas mesmo com células vazias', () => {
    // Com 34px mínimos, 2 linhas cabem em 80px; 3 linhas estourariam.
    const cols = chooseGridColumns({ ...base, count: 20, width: 480, height: 80 });
    expect(Math.ceil(20 / cols)).toBeLessThanOrEqual(2);
  });
});

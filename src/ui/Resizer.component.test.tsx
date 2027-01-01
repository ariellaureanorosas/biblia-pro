import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Grip } from './Resizer';

afterEach(cleanup);

function setup() {
  const onChange = vi.fn();
  const onCommit = vi.fn();
  const onReset = vi.fn();
  render(
    <Grip
      axis="y"
      title="Altura da lista"
      measure={() => 200}
      min={80}
      max={400}
      zoom={1}
      onChange={onChange}
      onCommit={onCommit}
      onReset={onReset}
    />,
  );
  return { grip: screen.getByRole('separator'), onChange, onCommit, onReset };
}

describe('Grip', () => {
  it('setas ajustam de 10 em 10 e persistem', () => {
    const { grip, onChange, onCommit } = setup();
    fireEvent.keyDown(grip, { key: 'ArrowDown' });
    expect(onChange).toHaveBeenCalledWith(210);
    fireEvent.keyDown(grip, { key: 'ArrowUp', shiftKey: true });
    expect(onChange).toHaveBeenLastCalledWith(199);
    expect(onCommit).toHaveBeenCalledTimes(2);
  });

  it('teclas sem direção são ignoradas', () => {
    const { grip, onChange } = setup();
    fireEvent.keyDown(grip, { key: 'ArrowRight' });
    expect(onChange).not.toHaveBeenCalled();
  });

  it('duplo clique restaura o padrão', () => {
    const { grip, onReset } = setup();
    fireEvent.doubleClick(grip);
    expect(onReset).toHaveBeenCalledTimes(1);
  });
});

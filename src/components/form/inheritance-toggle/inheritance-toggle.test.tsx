import { useState } from 'react';
import { expect, test, vi } from 'vite-plus/test';
import { render } from 'vitest-browser-react';
import { InheritanceToggle } from './inheritance-toggle.tsx';

function Toggle({ onChange }: { onChange: (inherited: boolean) => void }) {
  const [inherited, setInherited] = useState(true);
  return (
    <InheritanceToggle
      inherited={inherited}
      onInheritedChange={(next) => {
        setInherited(next);
        onChange(next);
      }}
      linkLabel="Use the product's images"
      unlinkLabel="Use own images"
    />
  );
}

test('is pressed while inherited and names what a press does', async () => {
  const onChange = vi.fn();
  const screen = await render(<Toggle onChange={onChange} />);

  const linked = screen.getByRole('button', { name: 'Use own images' });
  await expect.element(linked).toHaveAttribute('aria-pressed', 'true');

  await linked.click();

  const unlinked = screen.getByRole('button', {
    name: "Use the product's images",
  });
  await expect.element(unlinked).toHaveAttribute('aria-pressed', 'false');
  expect(onChange).toHaveBeenCalledWith(false);
});

test("doesn't submit the form it's in", async () => {
  const onSubmit = vi.fn((event: SubmitEvent) => event.preventDefault());
  const screen = await render(
    <form onSubmit={(event) => onSubmit(event.nativeEvent as SubmitEvent)}>
      <Toggle onChange={() => {}} />
    </form>,
  );

  await screen.getByRole('button', { name: 'Use own images' }).click();

  expect(onSubmit).not.toHaveBeenCalled();
});

import { useState } from 'react';
import preview from '../../../../.storybook/preview.tsx';
import { InheritanceToggle } from './inheritance-toggle.tsx';

const meta = preview.meta({
  title: 'Atoms/InheritanceToggle',
  component: InheritanceToggle,
  parameters: { layout: 'centered' },
});

function Toggle({ initial, compact }: { initial: boolean; compact?: boolean }) {
  const [inherited, setInherited] = useState(initial);
  return (
    <InheritanceToggle
      inherited={inherited}
      onInheritedChange={setInherited}
      linkLabel="Use the product's images"
      unlinkLabel="Use own images"
      compact={compact}
    />
  );
}

export const Inherited = meta.story({ render: () => <Toggle initial /> });

export const Overridden = meta.story({
  render: () => <Toggle initial={false} />,
});

/** Icon-sized, for a line of text; its hit area is still 24px. */
export const Compact = meta.story({
  render: () => (
    <span className="type-label-md text-base-primary inline-flex items-center gap-1.5">
      <Toggle initial compact />
      Images
    </span>
  ),
});

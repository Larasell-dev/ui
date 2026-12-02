import { cn } from 'cn';
import { LinkM, LinkUnlinkM } from '../../../icons.ts';
import { Icon } from '../../icon/icon.tsx';

type InheritanceToggleProps = {
  /** Whether it takes its value from its parent, e.g. a variant from its product. */
  inherited: boolean;
  onInheritedChange: (inherited: boolean) => void;
  /** Accessible names of the chain button in both states, so apps can translate them. */
  linkLabel: string;
  unlinkLabel: string;
  /**
   * Only as large as its icon, so it fits on a line of text, such as a section's title, without
   * making the line taller. Its hit area stays 24px square, the same as the default size.
   */
  compact?: boolean;
  DANGEROUS_className?: string;
};

/**
 * A chain button: linked, something shows and keeps its parent's value; unlinked, it has its
 * own. `InheritableLabel` puts one before a field's label; on its own it fits elsewhere, such as
 * a `<Section.Header>`'s `leading` slot for a whole section, there `compact`.
 */
export function InheritanceToggle({
  inherited,
  onInheritedChange,
  linkLabel,
  unlinkLabel,
  compact = false,
  DANGEROUS_className,
}: InheritanceToggleProps) {
  return (
    <button
      type="button"
      aria-pressed={inherited}
      aria-label={inherited ? unlinkLabel : linkLabel}
      title={inherited ? unlinkLabel : linkLabel}
      onClick={() => onInheritedChange(!inherited)}
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center justify-center',
        'focus-visible:focus-ring',
        compact
          ? // A pseudo-element around the icon takes the clicks and shows the hover, laid out over
            // the text around it instead of pushing it away.
            'hover:before:bg-state-selected-neutral-default relative isolate size-4 before:absolute before:-inset-1 before:-z-10'
          : 'hover:bg-state-selected-neutral-default size-6',
        inherited ? 'text-intent-accent' : 'text-base-tertiary',
        DANGEROUS_className,
      )}
    >
      <Icon icon={inherited ? LinkM : LinkUnlinkM} />
    </button>
  );
}

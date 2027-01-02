import { useId, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface AccordionItemData {
  id: string;
  title: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface AccordionProps {
  items: AccordionItemData[];
  type?: 'single' | 'multiple';
  defaultOpenIds?: string[];
  className?: string;
}

export function Accordion({
  items,
  type = 'single',
  defaultOpenIds,
  className,
}: AccordionProps) {
  const baseId = useId();
  const [openIds, setOpenIds] = useState<string[]>(() => {
    if (!defaultOpenIds?.length) {
      return [];
    }
    return type === 'single' ? [defaultOpenIds[0]] : [...defaultOpenIds];
  });

  function handleToggle(id: string) {
    setOpenIds((prev) => {
      const isCurrentlyOpen = prev.includes(id);
      if (type === 'single') {
        return isCurrentlyOpen ? [] : [id];
      }
      return isCurrentlyOpen
        ? prev.filter((openId) => openId !== id)
        : [...prev, id];
    });
  }

  return (
    <div
      className={cn(
        'rounded-[16px] border border-border bg-surface divide-y divide-border overflow-hidden',
        className,
      )}
    >
      {items.map((item, index) => {
        const isOpen = openIds.includes(item.id);
        const triggerId = `${baseId}-trigger-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div key={item.id}>
            <button
              id={triggerId}
              type="button"
              disabled={item.disabled}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => handleToggle(item.id)}
              className={cn(
                'flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-[14px] font-semibold leading-5 text-ink select-none cursor-pointer',
                'transition-[background-color,color,transform,scale] duration-200 ease-[var(--cordis-ease-out)] motion-reduce:transition-none motion-reduce:transform-none',
                'enabled:hover:bg-selected/50 motion-safe:enabled:active:scale-[0.995]',
                'focus-visible:relative focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-transparent focus-visible:ring-[3px] focus-visible:ring-focus-ring focus-visible:ring-inset',
                'disabled:cursor-not-allowed disabled:opacity-55',
              )}
            >
              <span className="min-w-0 flex-1">{item.title}</span>
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  'h-4 w-4 shrink-0 text-muted transition-transform duration-[320ms] ease-[var(--cordis-ease-quint)] motion-reduce:transition-none',
                  isOpen && 'rotate-180 text-accent',
                )}
              />
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className={cn(
                'grid transition-[grid-template-rows,opacity] duration-[320ms] ease-[var(--cordis-ease-quint)] motion-reduce:transition-none',
                isOpen
                  ? 'grid-rows-[1fr] opacity-100'
                  : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="overflow-hidden">
                <div className="px-4 pb-4 pt-0.5 text-[13px] leading-relaxed text-muted">
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

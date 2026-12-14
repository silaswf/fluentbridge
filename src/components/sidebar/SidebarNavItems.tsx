/**
 * @file src/components/sidebar/SidebarNavItems.tsx
 * @description Lista de links de navegação principal da barra lateral desktop com suporte ao modo recolhido, badges e navegação por teclado (ArrowUp/ArrowDown).
 * @exports NavItemDescriptor, SidebarNavItems
 */
import { useRef, type KeyboardEvent } from 'react';
import type { LucideIcon } from 'lucide-react';
import type { NavView } from '../Sidebar';

export interface NavItemDescriptor {
  id: NavView;
  label: string;
  shortLabel: string;
  Icon: LucideIcon;
  badge?: number;
  badgeColor?: string;
}

interface SidebarNavItemsProps {
  navItems: NavItemDescriptor[];
  activeView: NavView;
  isCollapsed: boolean;
  onChangeView: (view: NavView) => void;
}

const NAV_SECTIONS: Array<{
  title: string;
  ids: readonly NavView[];
}> = [
  { title: 'Aprender', ids: ['learn', 'tracks', 'tutor', 'review', 'exams'] },
  {
    title: 'Prática & Imersão',
    ids: ['community', 'live', 'immersion', 'news', 'tips', 'translator'],
  },
  { title: 'Gestão', ids: ['certificates', 'student_area', 'teacher', 'admin'] },
];

export function SidebarNavItems({
  navItems,
  activeView,
  isCollapsed,
  onChangeView,
}: SidebarNavItemsProps) {
  const itemById = new Map(navItems.map((item) => [item.id, item]));
  const knownIds = new Set(NAV_SECTIONS.flatMap((sec) => sec.ids));
  const extraItems = navItems.filter((item) => !knownIds.has(item.id));

  const sections = NAV_SECTIONS.map((sec) => ({
    title: sec.title,
    items: sec.ids
      .map((id) => itemById.get(id))
      .filter((item): item is NavItemDescriptor => Boolean(item)),
  })).filter((sec) => sec.items.length > 0);

  if (extraItems.length > 0) {
    sections.push({ title: 'Outros', items: extraItems });
  }

  const orderedIds = sections.flatMap((sec) => sec.items.map((item) => item.id));
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const handleNavKeyDown = (e: KeyboardEvent<HTMLButtonElement>, currentId: NavView) => {
    const idx = orderedIds.indexOf(currentId);
    if (idx === -1 || orderedIds.length === 0) return;

    let nextIdx: number | null = null;
    if (e.key === 'ArrowDown') {
      nextIdx = (idx + 1) % orderedIds.length;
    } else if (e.key === 'ArrowUp') {
      nextIdx = (idx - 1 + orderedIds.length) % orderedIds.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = orderedIds.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      const targetId = orderedIds[nextIdx];
      buttonRefs.current[targetId]?.focus();
    }
  };

  return (
    <nav className="mt-2.5 space-y-1.5" aria-label="Navegação principal">
      {sections.map((section) => (
        <div key={section.title} className="space-y-0.5">
          {!isCollapsed && (
            <p className="px-3 pt-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              {section.title}
            </p>
          )}
          {section.items.map(({ id, label, shortLabel, Icon, badge, badgeColor }) => {
            const active = activeView === id;
            return (
              <button
                key={id}
                ref={(el) => {
                  buttonRefs.current[id] = el;
                }}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => onChangeView(id)}
                onKeyDown={(e) => handleNavKeyDown(e, id)}
                title={isCollapsed ? label : undefined}
                className={`flex w-full items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isCollapsed ? 'justify-center px-2 py-2' : 'justify-between px-2.5 py-1.5'
                } rounded-lg text-left text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-blue-50 text-blue-700 shadow-2xs ring-1 ring-blue-200/80 dark:bg-blue-950/60 dark:text-blue-200 dark:ring-blue-800'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
                }`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      active
                        ? 'text-blue-600 dark:text-blue-300'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  />
                  {!isCollapsed && <span className="truncate">{label}</span>}
                  {isCollapsed && <span className="sr-only">{shortLabel}</span>}
                </span>
                {!isCollapsed && badge !== undefined && (
                  <span
                    className={`shrink-0 rounded-full px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                      badgeColor ?? 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      ))}
    </nav>
  );
}

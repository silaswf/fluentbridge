/**
 * @file src/components/sidebar/SidebarNavItems.tsx
 * @description Lista de links de navegação principal da barra lateral desktop agrupada em 5 hubs temáticos colapsáveis + Gestão (UX-21), com badges e navegação por teclado (ArrowUp/ArrowDown/Home/End).
 * @exports NavItemDescriptor, SIDEBAR_HUBS, SidebarNavItems
 */
import { useRef, useState, type KeyboardEvent } from 'react';
import { ChevronDown, type LucideIcon } from 'lucide-react';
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

const COLLAPSED_HUBS_STORAGE_KEY = 'fb_sidebar_collapsed_hubs_v1';

export const SIDEBAR_HUBS: Array<{
  id: string;
  title: string;
  ids: readonly NavView[];
}> = [
  { id: 'learn', title: 'Aprender', ids: ['learn', 'tracks', 'exams'] },
  { id: 'practice', title: 'Praticar', ids: ['review', 'tutor'] },
  {
    id: 'immersion',
    title: 'Imersão',
    ids: ['immersion', 'news', 'tips', 'translator'],
  },
  { id: 'community', title: 'Comunidade & Aulas', ids: ['community', 'live'] },
  { id: 'progress', title: 'Meu Progresso', ids: ['student_area', 'certificates'] },
  { id: 'management', title: 'Gestão', ids: ['teacher', 'admin'] },
];

function loadCollapsedHubs(): Set<string> {
  try {
    const raw = window.localStorage.getItem(COLLAPSED_HUBS_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.filter((v) => typeof v === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

function saveCollapsedHubs(hubs: Set<string>): void {
  try {
    window.localStorage.setItem(COLLAPSED_HUBS_STORAGE_KEY, JSON.stringify(Array.from(hubs)));
  } catch {
    // ignore storage quota errors
  }
}

export function SidebarNavItems({
  navItems,
  activeView,
  isCollapsed,
  onChangeView,
}: SidebarNavItemsProps) {
  const [collapsedHubs, setCollapsedHubs] = useState<Set<string>>(() =>
    typeof window !== 'undefined' ? loadCollapsedHubs() : new Set(),
  );

  const itemById = new Map(navItems.map((item) => [item.id, item]));
  const knownIds = new Set(SIDEBAR_HUBS.flatMap((sec) => sec.ids));
  const extraItems = navItems.filter((item) => !knownIds.has(item.id));

  const sections = SIDEBAR_HUBS.map((sec) => ({
    id: sec.id,
    title: sec.title,
    items: sec.ids
      .map((id) => itemById.get(id))
      .filter((item): item is NavItemDescriptor => Boolean(item)),
  })).filter((sec) => sec.items.length > 0);

  if (extraItems.length > 0) {
    sections.push({ id: 'extra', title: 'Outros', items: extraItems });
  }

  const toggleHub = (hubId: string) => {
    setCollapsedHubs((prev) => {
      const next = new Set(prev);
      if (next.has(hubId)) next.delete(hubId);
      else next.add(hubId);
      saveCollapsedHubs(next);
      return next;
    });
  };

  const orderedIds = sections.flatMap((sec) =>
    !isCollapsed && collapsedHubs.has(sec.id) ? [] : sec.items.map((item) => item.id),
  );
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
    <nav className="mt-1 space-y-0.5" aria-label="Navegação principal">
      {sections.map((section) => {
        const isHubClosed = !isCollapsed && collapsedHubs.has(section.id);
        return (
          <div key={section.id} className="space-y-0">
            {!isCollapsed && (
              <div className="flex w-full items-center justify-between px-2 pt-0.5 pb-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  {section.title}
                </span>
                <button
                  type="button"
                  data-testid={`sidebar-hub-${section.id}`}
                  aria-expanded={!isHubClosed}
                  aria-label={isHubClosed ? 'Expandir grupo do menu' : 'Recolher grupo do menu'}
                  onClick={() => toggleHub(section.id)}
                  className="inline-flex min-h-6 min-w-6 items-center justify-center rounded p-0.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 cursor-pointer"
                >
                  <ChevronDown
                    className={`h-3 w-3 transition-transform ${isHubClosed ? '-rotate-90' : ''}`}
                  />
                </button>
              </div>
            )}
            {!isHubClosed &&
              section.items.map(({ id, label, shortLabel, Icon, badge, badgeColor }) => {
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
                      isCollapsed ? 'justify-center px-2 py-2' : 'justify-between px-2.5 py-1'
                    } rounded-lg text-left text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-blue-50 text-blue-700 shadow-2xs ring-1 ring-blue-200/80 dark:bg-blue-950/60 dark:text-blue-200 dark:ring-blue-800'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <Icon
                        className={`h-3.5 w-3.5 shrink-0 ${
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
        );
      })}
    </nav>
  );
}

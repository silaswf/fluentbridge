/**
 * @file src/components/sidebar/SidebarNavItems.tsx
 * @description Lista de links de navegação principal da barra lateral desktop com suporte ao modo recolhido e badges.
 * @exports NavItemDescriptor, SidebarNavItems
 */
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

export function SidebarNavItems({
  navItems,
  activeView,
  isCollapsed,
  onChangeView,
}: SidebarNavItemsProps) {
  return (
    <nav className="mt-4 space-y-1" aria-label="Navegação principal">
      {navItems.map(({ id, label, shortLabel, Icon, badge, badgeColor }) => {
        const active = activeView === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onChangeView(id)}
            title={isCollapsed ? label : undefined}
            className={`flex w-full items-center ${
              isCollapsed ? 'justify-center px-2 py-2.5' : 'justify-between px-3.5 py-2.5'
            } rounded-xl text-left text-sm font-semibold transition-all cursor-pointer ${
              active
                ? 'bg-blue-50 text-blue-700 shadow-2xs ring-1 ring-blue-200/80'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <span className="flex items-center gap-3">
              <Icon
                className={`h-4.5 w-4.5 shrink-0 ${
                  active ? 'text-blue-600' : 'text-slate-400'
                }`}
              />
              {!isCollapsed && <span>{label}</span>}
              {isCollapsed && <span className="sr-only">{shortLabel}</span>}
            </span>
            {!isCollapsed && badge !== undefined && (
              <span
                className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-bold ${
                  badgeColor ?? 'bg-slate-100 text-slate-700'
                }`}
              >
                {badge}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}

/**
 * @file src/components/common/VirtualList.tsx
 * @description Componente leve de virtualização O(1) em janela fixa para listas longas (1 ou 2 colunas), montando apenas os itens visíveis + overscan.
 * @exports VirtualList, VirtualListProps
 */
import { useState, type ReactNode, type UIEvent } from 'react';

export interface VirtualListProps<T> {
  items: T[];
  itemHeight: number;
  containerHeight: number;
  overscan?: number;
  columns?: 1 | 2;
  gap?: number;
  renderItem: (item: T, index: number) => ReactNode;
  getItemKey?: (item: T, index: number) => string | number;
  dataTestId?: string;
  emptyState?: ReactNode;
  className?: string;
}

export function VirtualList<T>({
  items,
  itemHeight,
  containerHeight,
  overscan = 6,
  columns = 1,
  gap = 12,
  renderItem,
  getItemKey,
  dataTestId,
  emptyState,
  className = '',
}: VirtualListProps<T>) {
  const [scrollTop, setScrollTop] = useState(0);

  if (items.length === 0) {
    return <>{emptyState ?? null}</>;
  }

  const safeCols = columns === 2 ? 2 : 1;
  const safeItemHeight = Math.max(40, itemHeight);
  const rowHeight = safeItemHeight + gap;
  const totalRows = Math.ceil(items.length / safeCols);
  const totalHeight = Math.max(0, totalRows * rowHeight - gap);

  const visibleRowCount = Math.max(1, Math.ceil(containerHeight / rowHeight));
  const currentRow = Math.max(0, Math.floor(scrollTop / rowHeight));
  const startRow = Math.max(0, currentRow - overscan);
  const endRow = Math.min(totalRows - 1, currentRow + visibleRowCount + overscan);

  const startIndex = startRow * safeCols;
  const endIndex = Math.min(items.length, (endRow + 1) * safeCols);
  const visibleItems = items.slice(startIndex, endIndex);
  const offsetY = startRow * rowHeight;

  const handleScroll = (e: UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  };

  return (
    <div
      data-testid={dataTestId}
      onScroll={handleScroll}
      style={{ height: containerHeight }}
      className={`overflow-y-auto pr-1 ${className}`}
    >
      <div style={{ height: totalHeight, position: 'relative' }}>
        <div
          style={{
            transform: `translateY(${offsetY}px)`,
            gap: `${gap}px`,
          }}
          className={safeCols === 2 ? 'grid grid-cols-2' : 'grid grid-cols-1'}
        >
          {visibleItems.map((item, offset) => {
            const index = startIndex + offset;
            const key = getItemKey ? getItemKey(item, index) : index;
            return (
              <div key={key} style={{ minHeight: safeItemHeight }}>
                {renderItem(item, index)}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

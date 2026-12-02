/**
 * @file src/components/live/LiveWhiteboardPanel.tsx
 * @description Lousa interativa leve em HTML5 Canvas (cores de caneta, desfazer traço e limpar) com bloco rápido de vocabulário/correções anexável à Ata da aula.
 * @exports LiveWhiteboardPanel
 */
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { Eraser, PenTool, RotateCcw, StickyNote } from 'lucide-react';

interface StrokePoint {
  x: number;
  y: number;
}

interface StrokePath {
  color: string;
  width: number;
  points: StrokePoint[];
}

const PEN_COLORS = [
  { id: 'slate', label: 'Preto', hex: '#0f172a' },
  { id: 'blue', label: 'Azul', hex: '#2563eb' },
  { id: 'rose', label: 'Vermelho', hex: '#e11d48' },
  { id: 'emerald', label: 'Verde', hex: '#059669' },
];

interface LiveWhiteboardPanelProps {
  onAppendNotes: (text: string) => void;
}

export function LiveWhiteboardPanel({ onAppendNotes }: LiveWhiteboardPanelProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [penColor, setPenColor] = useState<string>(PEN_COLORS[0].hex);
  const [strokes, setStrokes] = useState<StrokePath[]>([]);
  const activeStrokeRef = useRef<StrokePath | null>(null);
  const [quickNotes, setQuickNotes] = useState('');

  const redrawCanvas = (allStrokes: StrokePath[]) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (const stroke of allStrokes) {
      if (stroke.points.length === 0) continue;
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = stroke.width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
      for (let i = 1; i < stroke.points.length; i += 1) {
        ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
      }
      if (stroke.points.length === 1) {
        ctx.lineTo(stroke.points[0].x + 0.01, stroke.points[0].y + 0.01);
      }
      ctx.stroke();
    }
  };

  useEffect(() => {
    redrawCanvas(strokes);
  }, [strokes]);

  const getCanvasPoint = (e: PointerEvent<HTMLCanvasElement>): StrokePoint => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = rect.width > 0 ? canvas.width / rect.width : 1;
    const scaleY = rect.height > 0 ? canvas.height / rect.height : 1;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const point = getCanvasPoint(e);
    const newStroke: StrokePath = {
      color: penColor,
      width: 3,
      points: [point],
    };
    activeStrokeRef.current = newStroke;
    redrawCanvas([...strokes, newStroke]);
  };

  const handlePointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!activeStrokeRef.current) return;
    const point = getCanvasPoint(e);
    activeStrokeRef.current.points.push(point);
    redrawCanvas([...strokes, activeStrokeRef.current]);
  };

  const handlePointerUp = () => {
    if (!activeStrokeRef.current) return;
    const finished = activeStrokeRef.current;
    activeStrokeRef.current = null;
    setStrokes((prev) => [...prev, finished]);
  };

  const handleUndo = () => {
    setStrokes((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    activeStrokeRef.current = null;
    setStrokes([]);
  };

  const handleAttachNotes = () => {
    const trimmed = quickNotes.trim();
    if (!trimmed) return;
    onAppendNotes(trimmed);
    setQuickNotes('');
  };

  return (
    <div
      data-testid="live-whiteboard-panel"
      className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-slate-100">
          <PenTool className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
          <span>Lousa Interativa &amp; Correções Rápidas</span>
        </h4>
        <div className="flex flex-wrap items-center gap-1.5">
          {PEN_COLORS.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-label={`Cor ${c.label}`}
              onClick={() => setPenColor(c.hex)}
              className={`h-6 w-6 rounded-full border-2 cursor-pointer ${
                penColor === c.hex
                  ? 'border-indigo-500 ring-2 ring-indigo-300'
                  : 'border-white dark:border-slate-700'
              }`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
          <button
            type="button"
            onClick={handleUndo}
            disabled={strokes.length === 0}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Desfazer</span>
          </button>
          <button
            type="button"
            onClick={handleClear}
            disabled={strokes.length === 0}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
          >
            <Eraser className="h-3 w-3" />
            <span>Limpar</span>
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        width={720}
        height={240}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="h-48 w-full touch-none rounded-xl border border-slate-200 bg-white shadow-inner dark:border-slate-700"
      />

      <div className="space-y-2">
        <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-200">
          Notas rápidas de vocabulário e correções
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <textarea
            rows={2}
            value={quickNotes}
            onChange={(e) => setQuickNotes(e.target.value)}
            placeholder="Ex.: 'I went to the store' (em vez de 'I goed')..."
            className="flex-1 rounded-xl border border-slate-200 bg-white p-2 text-xs text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
          <button
            type="button"
            data-testid="whiteboard-attach-notes-btn"
            onClick={handleAttachNotes}
            disabled={!quickNotes.trim()}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700 disabled:opacity-40 cursor-pointer"
          >
            <StickyNote className="h-3.5 w-3.5" />
            <span>Anexar notas à Ata</span>
          </button>
        </div>
      </div>
    </div>
  );
}

import { Pencil, Eraser, Undo2, Redo2, Trash2 } from "lucide-react";
import clsx from "clsx";

const COLORS = ["#0f172a", "#ef4444", "#f59e0b", "#22c55e", "#3b82f6", "#a855f7"];
const BRUSH_SIZES = [2, 4, 8, 16];

export default function Toolbar({
  tool,
  onToolChange,
  color,
  onColorChange,
  brushSize,
  onBrushSizeChange,
  onUndo,
  onRedo,
  onClear,
  canUndo,
  canRedo,
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
      <div className="flex gap-1 rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
        <button
          onClick={() => onToolChange("draw")}
          className={clsx("rounded-lg p-2", tool === "draw" ? "bg-white dark:bg-slate-700 shadow-sm" : "text-slate-500")}
          aria-label="Draw"
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          onClick={() => onToolChange("erase")}
          className={clsx("rounded-lg p-2", tool === "erase" ? "bg-white dark:bg-slate-700 shadow-sm" : "text-slate-500")}
          aria-label="Erase"
        >
          <Eraser className="h-4 w-4" />
        </button>
      </div>

      <div className="flex items-center gap-1.5">
        {COLORS.map((c) => (
          <button
            key={c}
            onClick={() => onColorChange(c)}
            className={clsx(
              "h-6 w-6 rounded-full border-2",
              color === c ? "border-brand-500" : "border-transparent"
            )}
            style={{ backgroundColor: c }}
            aria-label={`Color ${c}`}
          />
        ))}
      </div>

      <div className="flex items-center gap-1.5">
        {BRUSH_SIZES.map((size) => (
          <button
            key={size}
            onClick={() => onBrushSizeChange(size)}
            className={clsx(
              "flex h-8 w-8 items-center justify-center rounded-lg",
              brushSize === size ? "bg-brand-50 dark:bg-brand-900/40" : "hover:bg-slate-100 dark:hover:bg-slate-800"
            )}
            aria-label={`Brush size ${size}`}
          >
            <span className="rounded-full bg-slate-700 dark:bg-slate-300" style={{ width: size, height: size }} />
          </button>
        ))}
      </div>

      <div className="ml-auto flex items-center gap-1">
        <button disabled={!canUndo} onClick={onUndo} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-40 dark:hover:bg-slate-800">
          <Undo2 className="h-4 w-4" />
        </button>
        <button disabled={!canRedo} onClick={onRedo} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-40 dark:hover:bg-slate-800">
          <Redo2 className="h-4 w-4" />
        </button>
        <button onClick={onClear} className="rounded-lg p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20">
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

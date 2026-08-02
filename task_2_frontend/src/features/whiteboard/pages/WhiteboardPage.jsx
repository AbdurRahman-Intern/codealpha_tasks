import { useEffect, useRef, useState, useCallback } from "react";
import Header from "../../../components/layout/Header";
import Toolbar from "../components/Toolbar";

// Frontend-only canvas whiteboard. Undo/redo works off an in-memory stack of
// ImageData snapshots. Wire this component's draw events to socket.js
// ("whiteboard:draw") when you're ready to sync strokes across participants.
export default function WhiteboardPage() {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const historyRef = useRef([]);
  const redoStackRef = useRef([]);

  const [tool, setTool] = useState("draw");
  const [color, setColor] = useState("#0f172a");
  const [brushSize, setBrushSize] = useState(4);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const resize = () => {
      const parent = canvas.parentElement;
      const prevImage = canvas.width ? canvas.toDataURL() : null;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (prevImage) {
        const img = new Image();
        img.onload = () => ctx.drawImage(img, 0, 0);
        img.src = prevImage;
      }
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const pushHistory = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    historyRef.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
    if (historyRef.current.length > 50) historyRef.current.shift();
    redoStackRef.current = [];
    setCanUndo(true);
    setCanRedo(false);
  }, []);

  const getPos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const point = e.touches ? e.touches[0] : e;
    return { x: point.clientX - rect.left, y: point.clientY - rect.top };
  };

  const handleStart = (e) => {
    isDrawingRef.current = true;
    pushHistory();
    const ctx = canvasRef.current.getContext("2d");
    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const handleMove = (e) => {
    if (!isDrawingRef.current) return;
    const ctx = canvasRef.current.getContext("2d");
    const { x, y } = getPos(e);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = tool === "erase" ? brushSize * 4 : brushSize;
    ctx.strokeStyle = tool === "erase" ? "#ffffff" : color;
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handleEnd = () => {
    isDrawingRef.current = false;
  };

  const restore = (imageData) => {
    const canvas = canvasRef.current;
    canvas.getContext("2d").putImageData(imageData, 0, 0);
  };

  const handleUndo = () => {
    if (!historyRef.current.length) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    redoStackRef.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
    const prev = historyRef.current.pop();
    restore(prev);
    setCanUndo(historyRef.current.length > 0);
    setCanRedo(true);
  };

  const handleRedo = () => {
    if (!redoStackRef.current.length) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    historyRef.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
    const next = redoStackRef.current.pop();
    restore(next);
    setCanUndo(true);
    setCanRedo(redoStackRef.current.length > 0);
  };

  const handleClear = () => {
    pushHistory();
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div className="flex h-[calc(100vh-6rem)] flex-col">
      <Header title="Whiteboard" subtitle="Sketch out ideas together in real time." />
      <Toolbar
        tool={tool}
        onToolChange={setTool}
        color={color}
        onColorChange={setColor}
        brushSize={brushSize}
        onBrushSizeChange={setBrushSize}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onClear={handleClear}
        canUndo={canUndo}
        canRedo={canRedo}
      />
      <div className="mt-4 flex-1 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
        <canvas
          ref={canvasRef}
          className="h-full w-full cursor-crosshair touch-none"
          onMouseDown={handleStart}
          onMouseMove={handleMove}
          onMouseUp={handleEnd}
          onMouseLeave={handleEnd}
          onTouchStart={handleStart}
          onTouchMove={handleMove}
          onTouchEnd={handleEnd}
        />
      </div>
    </div>
  );
}

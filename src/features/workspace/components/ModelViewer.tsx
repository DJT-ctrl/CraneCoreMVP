import { motion } from "framer-motion";
import { ZoomIn, ZoomOut, RotateCcw, Maximize2 } from "lucide-react";

export function ModelViewer() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-[60%] bg-card border border-border rounded-xl overflow-hidden flex flex-col"
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-secondary/30">
        <span className="text-sm font-medium">3D Viewer</span>
        <div className="flex items-center gap-1">
          <button className="p-2 rounded-lg hover:bg-accent transition-colors">
            <ZoomIn className="w-4 h-4 text-muted-foreground" />
          </button>
          <button className="p-2 rounded-lg hover:bg-accent transition-colors">
            <ZoomOut className="w-4 h-4 text-muted-foreground" />
          </button>
          <button className="p-2 rounded-lg hover:bg-accent transition-colors">
            <RotateCcw className="w-4 h-4 text-muted-foreground" />
          </button>
          <button className="p-2 rounded-lg hover:bg-accent transition-colors">
            <Maximize2 className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>

      <div className="flex-1 bg-secondary/20 blueprint-grid flex items-center justify-center relative">
        <div className="relative">
          <svg
            viewBox="0 0 300 250"
            className="w-80 h-64"
            fill="none"
            stroke="currentColor"
          >
            <g className="text-primary" strokeWidth="1">
              <path d="M150 200 L50 150 L50 50 L150 100 Z" fill="hsl(217 91% 60% / 0.1)" />
              <path d="M150 200 L250 150 L250 50 L150 100 Z" fill="hsl(217 91% 60% / 0.05)" />
              <path d="M50 50 L150 0 L250 50 L150 100 Z" fill="hsl(217 91% 60% / 0.15)" />
              
              {[0, 1, 2].map((row) =>
                [0, 1].map((col) => (
                  <rect
                    key={`f-${row}-${col}`}
                    x={70 + col * 35}
                    y={65 + row * 35}
                    width="20"
                    height="25"
                    className="text-cyan-laser/30"
                    strokeWidth="0.5"
                    transform={`skewY(-26.57) translate(${col * -10}, ${row * 5})`}
                  />
                ))
              )}
              
              <line x1="150" y1="100" x2="150" y2="200" strokeDasharray="4 2" className="text-primary/30" />
              <line x1="50" y1="100" x2="150" y2="150" strokeDasharray="4 2" className="text-primary/30" />
              <line x1="250" y1="100" x2="150" y2="150" strokeDasharray="4 2" className="text-primary/30" />
            </g>
          </svg>
          
          <div className="absolute top-4 right-4 px-2 py-1 bg-primary/10 text-primary text-xs rounded font-mono">
            Berlin Residential
          </div>
        </div>
        
        <div className="absolute bottom-4 left-4 text-xs text-muted-foreground">
          <p>Click and drag to rotate • Scroll to zoom</p>
        </div>
      </div>
    </motion.div>
  );
}

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, File, X, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { detectedTags, scannerTips } from "@/constants/scannerMockData";

export default function Scanner() {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [visibleTags, setVisibleTags] = useState<string[]>([]);
  const navigate = useNavigate();

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      startScan(droppedFile);
    }
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      startScan(selectedFile);
    }
  }, []);

  const startScan = (selectedFile: File) => {
    setFile(selectedFile);
    setIsScanning(true);
    setVisibleTags([]);

    // Simulate tag detection
    detectedTags.forEach((tag) => {
      setTimeout(() => {
        setVisibleTags((prev) => [...prev, tag.label]);
      }, tag.delay * 1000);
    });

    // Complete scan after all tags
    setTimeout(() => {
      setIsScanning(false);
      setScanComplete(true);
    }, 5000);
  };

  const resetScan = () => {
    setFile(null);
    setIsScanning(false);
    setScanComplete(false);
    setVisibleTags([]);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Blueprint Scanner</h1>
        <p className="text-muted-foreground mt-1">
          Upload your architectural drawings for AI-powered analysis
        </p>
      </div>

      {/* Drop Zone */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative"
      >
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`
            relative border-2 border-dashed rounded-2xl p-12 transition-all duration-300
            ${
              isDragging
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50 hover:bg-card/50"
            }
            ${file ? "border-solid" : ""}
          `}
        >
          {/* Scanning Laser */}
          {isScanning && (
            <motion.div
              initial={{ top: 0 }}
              animate={{ top: "100%" }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-laser to-transparent shadow-[0_0_20px_hsl(185,100%,50%)]"
              style={{ zIndex: 10 }}
            />
          )}

          {!file ? (
            <div className="text-center">
              <div className="w-20 h-20 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-6">
                <Upload className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">
                Drop your blueprint here
              </h3>
              <p className="text-muted-foreground mb-6">
                Supports PDF, DWG, DXF, and image formats
              </p>
              <label>
                <input
                  type="file"
                  className="hidden"
                  accept=".pdf,.dwg,.dxf,.png,.jpg,.jpeg"
                  onChange={handleFileSelect}
                />
                <Button
                  variant="outline"
                  className="border-border hover:bg-accent cursor-pointer"
                  asChild
                >
                  <span>Browse files</span>
                </Button>
              </label>
            </div>
          ) : (
            <div className="min-h-[300px] relative">
              {/* File Info */}
              <div className="absolute top-0 left-0 right-0 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <File className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{file.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                {!isScanning && (
                  <button
                    onClick={resetScan}
                    className="p-2 rounded-lg hover:bg-accent transition-colors"
                  >
                    <X className="w-5 h-5 text-muted-foreground" />
                  </button>
                )}
              </div>

              {/* Blueprint Preview Area */}
              <div className="mt-16 h-64 bg-secondary/30 rounded-xl blueprint-grid flex items-center justify-center relative overflow-hidden">
                {/* Simulated Blueprint */}
                <svg
                  viewBox="0 0 200 150"
                  className="w-full h-full opacity-30"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="0.5"
                >
                  <rect x="20" y="20" width="160" height="110" className="text-primary" />
                  <line x1="20" y1="70" x2="180" y2="70" className="text-primary" />
                  <line x1="100" y1="20" x2="100" y2="130" className="text-primary" />
                  <rect x="30" y="30" width="30" height="30" className="text-primary/60" />
                  <rect x="70" y="80" width="25" height="40" className="text-primary/60" />
                  <rect x="110" y="30" width="60" height="30" className="text-primary/60" />
                  <circle cx="150" cy="100" r="15" className="text-primary/40" />
                </svg>

                {/* Detected Tags */}
                <AnimatePresence>
                  {visibleTags.map((tag, i) => (
                    <motion.div
                      key={tag}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      style={{
                        position: "absolute",
                        top: `${20 + (i % 3) * 30}%`,
                        left: `${15 + (i % 4) * 20}%`,
                      }}
                      className="px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-medium shadow-glow"
                    >
                      Found: {tag}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Status */}
              <div className="mt-6 text-center">
                {isScanning && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center justify-center gap-2 text-primary"
                  >
                    <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                    <span className="font-medium">Analyzing blueprint...</span>
                  </motion.div>
                )}
                {scanComplete && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-center gap-2 text-success">
                      <CheckCircle2 className="w-5 h-5" />
                      <span className="font-medium">Analysis complete</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Detected {visibleTags.length} structural elements and materials
                    </p>
                    <Button
                      onClick={() => navigate("/app/workspace")}
                      className="bg-primary hover:bg-primary/90"
                    >
                      Open in Workspace
                    </Button>
                  </motion.div>
                )}
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Tips */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {scannerTips.map((tip, i) => (
          <motion.div
            key={tip.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="p-4 bg-card border border-border rounded-xl"
          >
            <h4 className="font-medium mb-1">{tip.title}</h4>
            <p className="text-sm text-muted-foreground">{tip.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

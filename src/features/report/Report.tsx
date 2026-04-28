import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingDown, ArrowRight, Sparkles, Download, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { metrics, comparisons } from "@/constants/reportMockData";

export default function Report() {
  const [showConfetti, setShowConfetti] = useState(false);
  const [appliedSwaps, setAppliedSwaps] = useState<number[]>([]);

  const handleApplySwap = (id: number) => {
    if (!appliedSwaps.includes(id)) {
      setAppliedSwaps([...appliedSwaps, id]);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  };

  const applyAllSwaps = () => {
    setAppliedSwaps(comparisons.map((c) => c.id));
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 relative">
      {/* Euro Confetti */}
      <AnimatePresence>
        {showConfetti && (
          <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  x: Math.random() * window.innerWidth,
                  y: -50,
                  rotate: 0,
                  opacity: 1,
                }}
                animate={{
                  y: window.innerHeight + 100,
                  rotate: 720,
                  opacity: 0,
                }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  delay: Math.random() * 0.5,
                  ease: "easeIn",
                }}
                className="absolute text-2xl font-bold text-success"
                style={{ left: `${Math.random() * 100}%` }}
              >
                €
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">Optimization Report</h1>
          <p className="text-muted-foreground mt-1">
            Berlin Residential Complex • Generated Dec 15, 2024
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="border-border">
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
          <Button variant="outline" className="border-border">
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </Button>
        </div>
      </div>

      {/* Hero Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-success/10 via-card to-card border border-success/20 rounded-2xl p-8"
      >
        <div className="flex items-center gap-2 text-success mb-4">
          <TrendingDown className="w-5 h-5" />
          <span className="text-sm font-medium">Cost Reduction Achieved</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {metrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <p className="text-sm text-muted-foreground">{metric.label}</p>
              <p className={`text-4xl font-bold font-mono mt-1 ${metric.color}`}>
                {metric.value}
              </p>
              <p className="text-xs text-muted-foreground mt-1">{metric.change}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Comparison Cards */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">Recommended Swaps</h2>
          <Button
            onClick={applyAllSwaps}
            disabled={appliedSwaps.length === comparisons.length}
            className="bg-primary hover:bg-primary/90"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Apply All Swaps
          </Button>
        </div>

        <div className="space-y-4">
          {comparisons.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className={`bg-card border rounded-xl p-6 transition-all duration-300 ${
                appliedSwaps.includes(item.id)
                  ? "border-success/50 bg-success/5"
                  : "border-border"
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">{item.title}</h3>
                <div className="px-3 py-1 rounded-full bg-success/10 text-success text-sm font-mono font-medium">
                  Save {item.savings}
                </div>
              </div>

              <div className="grid grid-cols-[1fr_auto_1fr] gap-6 items-center">
                <div className="p-4 rounded-lg bg-secondary/50 border border-destructive/20">
                  <p className="text-xs text-muted-foreground mb-1">Before</p>
                  <p className="font-medium text-destructive">{item.before.label}</p>
                  <div className="flex items-center justify-between mt-2 text-sm">
                    <span className="text-muted-foreground">{item.before.quantity}</span>
                    <span className="font-mono">{item.before.cost}</span>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    <ArrowRight className="w-6 h-6 text-primary" />
                  </motion.div>
                </div>

                <div className="p-4 rounded-lg bg-secondary/50 border border-success/20">
                  <p className="text-xs text-muted-foreground mb-1">After</p>
                  <p className="font-medium text-success">{item.after.label}</p>
                  <div className="flex items-center justify-between mt-2 text-sm">
                    <span className="text-muted-foreground">{item.after.quantity}</span>
                    <span className="font-mono">{item.after.cost}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <Button
                  onClick={() => handleApplySwap(item.id)}
                  disabled={appliedSwaps.includes(item.id)}
                  variant={appliedSwaps.includes(item.id) ? "outline" : "default"}
                  className={
                    appliedSwaps.includes(item.id)
                      ? "border-success text-success hover:bg-success/10"
                      : "bg-primary hover:bg-primary/90"
                  }
                >
                  {appliedSwaps.includes(item.id) ? (
                    <>
                      <span className="mr-2">✓</span>
                      Applied
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Apply Swap
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-card border border-border rounded-xl p-6"
      >
        <h3 className="font-semibold mb-4">Engineering Notes</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <span className="text-primary">•</span>
            C25/30 concrete is sufficient for the calculated load-bearing requirements per EN 1992-1-1.
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary">•</span>
            Rebar optimization maintains structural safety factors while reducing material waste by 10.7%.
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary">•</span>
            Pad foundations are viable due to favorable soil conditions (qallowable = 200 kN/m²).
          </li>
        </ul>
      </motion.div>
    </div>
  );
}

import { useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Layers, AlertTriangle, Euro } from "lucide-react";
import { materials, complianceItems, costBreakdown } from "@/constants/workspaceMockData";

export function IntelligenceSidebar() {
  const [activeTab, setActiveTab] = useState("materials");

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-[40%] bg-card border border-border rounded-xl overflow-hidden flex flex-col"
    >
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <TabsList className="w-full justify-start rounded-none border-b border-border bg-secondary/30 p-0 h-auto">
          <TabsTrigger
            value="materials"
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
          >
            <Layers className="w-4 h-4 mr-2" />
            Materials
          </TabsTrigger>
          <TabsTrigger
            value="compliance"
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
          >
            <AlertTriangle className="w-4 h-4 mr-2" />
            Compliance
          </TabsTrigger>
          <TabsTrigger
            value="cost"
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
          >
            <Euro className="w-4 h-4 mr-2" />
            Cost
          </TabsTrigger>
        </TabsList>

        <div className="flex-1 overflow-auto">
          <TabsContent value="materials" className="m-0 p-4 space-y-2">
            {materials.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-3 rounded-lg border border-border data-row-glow cursor-pointer"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-sm">{item.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {item.quantity} @ {item.price}
                    </p>
                  </div>
                  <span className="font-mono text-sm text-primary">{item.total}</span>
                </div>
              </motion.div>
            ))}
          </TabsContent>

          <TabsContent value="compliance" className="m-0 p-4 space-y-2">
            {complianceItems.map((item, i) => (
              <motion.div
                key={item.code}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-3 rounded-lg border border-border data-row-glow cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <code className="text-sm font-mono text-primary">{item.code}</code>
                      <Badge
                        variant={item.status === "pass" ? "default" : "destructive"}
                        className={
                          item.status === "pass"
                            ? "bg-success/10 text-success border-success/20 hover:bg-success/20"
                            : "bg-warning/10 text-warning border-warning/20 hover:bg-warning/20"
                        }
                      >
                        {item.status === "pass" ? "PASS" : "WARNING"}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </TabsContent>

          <TabsContent value="cost" className="m-0 p-4 space-y-4">
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
              <p className="text-sm text-muted-foreground">Estimated Total</p>
              <p className="text-3xl font-bold font-mono mt-1">€200,080</p>
            </div>

            <div className="space-y-3">
              {costBreakdown.map((item, i) => (
                <motion.div
                  key={item.category}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span>{item.category}</span>
                    <span className="font-mono">{item.amount}</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.percentage}%` }}
                      transition={{ delay: i * 0.1 + 0.2, duration: 0.5 }}
                      className="h-full bg-primary rounded-full"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </motion.div>
  );
}

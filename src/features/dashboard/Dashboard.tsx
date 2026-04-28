import { motion } from "framer-motion";
import { Plus, MoreVertical, Clock, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "react-router-dom";
import { projects, getScoreColor } from "@/constants/dashboardMockData";

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back, John. You have 3 projects pending optimization.
          </p>
        </div>
        <Link to="/app/scanner">
          <Button className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card border border-border rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-muted-foreground">Total Savings</span>
            <TrendingUp className="w-4 h-4 text-success" />
          </div>
          <p className="text-3xl font-bold font-mono text-success">€124,500</p>
          <p className="text-xs text-muted-foreground mt-1">
            +12.5% from last month
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card border border-border rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-muted-foreground">Active Projects</span>
          </div>
          <p className="text-3xl font-bold font-mono">6</p>
          <p className="text-xs text-muted-foreground mt-1">
            3 optimized, 2 need review, 1 in progress
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card border border-border rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-muted-foreground">Avg. Score</span>
          </div>
          <p className="text-3xl font-bold font-mono">81.5</p>
          <p className="text-xs text-muted-foreground mt-1">
            Across all projects
          </p>
        </motion.div>
      </div>

      {/* Recent Projects */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Recent Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
            >
              <Link to="/app/workspace">
                <div className="group bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 cursor-pointer">
                  {/* Thumbnail */}
                  <div
                    className={`h-40 ${project.thumbnail} blueprint-grid relative`}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-24 h-32 border-2 border-current opacity-20 relative">
                        <div className="absolute top-2 left-2 right-2 bottom-8 grid grid-cols-2 gap-1">
                          {[...Array(6)].map((_, i) => (
                            <div
                              key={i}
                              className="border border-current opacity-40"
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="p-2 rounded-lg bg-background/80 backdrop-blur-sm hover:bg-background transition-colors">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-popover border-border">
                          <DropdownMenuItem>Open</DropdownMenuItem>
                          <DropdownMenuItem>Duplicate</DropdownMenuItem>
                          <DropdownMenuItem>Archive</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium truncate">{project.name}</h3>
                        <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          {project.lastEdited}
                        </div>
                      </div>
                      <div
                        className={`px-2 py-1 rounded-md text-xs font-mono font-medium border ${getScoreColor(
                          project.score
                        )}`}
                      >
                        {project.score}/100
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

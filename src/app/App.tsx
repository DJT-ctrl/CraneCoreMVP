import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Landing from "@/features/landing/Landing";
import Login from "@/features/auth/Login";
import Signup from "@/features/auth/Signup";
import Dashboard from "@/features/dashboard/Dashboard";
import Scanner from "@/features/scanner/Scanner";
import Workspace from "@/features/workspace/Workspace";
import Report from "@/features/report/Report";
import Settings from "@/features/settings/Settings";
import Admin from "@/features/admin/Admin";
import NotFound from "@/features/not-found/NotFound";

// Layout
import { AppLayout } from "@/components/layout/AppLayout";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          {/* App Routes with Sidebar Layout */}
          <Route path="/app" element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="projects" element={<Dashboard />} />
            <Route path="scanner" element={<Scanner />} />
            <Route path="workspace" element={<Workspace />} />
            <Route path="report" element={<Report />} />
            <Route path="team" element={<Admin />} />
            <Route path="settings" element={<Settings />} />
            <Route path="billing" element={<Settings />} />
            <Route path="admin" element={<Admin />} />
          </Route>
          
          {/* Catch-all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

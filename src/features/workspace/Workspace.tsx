import { ModelViewer } from "./components/ModelViewer";
import { IntelligenceSidebar } from "./components/IntelligenceSidebar";

export default function Workspace() {
  return (
    <div className="h-[calc(100vh-8rem)] flex gap-4">
      {/* Left Panel - 3D Viewer */}
      <ModelViewer />

      {/* Right Panel - Intelligence Sidebar */}
      <IntelligenceSidebar />
    </div>
  );
}

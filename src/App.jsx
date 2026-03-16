import FileUploader from "./components/ui/FileUploader/FileUploader";
import Toolbar from "./components/ui/Toolbar/Toolbar";
import CornerstoneViewer from "./components/ui/CornerstoneViewer/CornerstoneViewer";
import { useState } from "react";

function App() {
  const [files, setFiles] = useState([]);
  const [activeTool, setActiveTool] = useState("Pan");

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center" }}>
        <FileUploader onFiles={(f) => setFiles(f)} />
        <Toolbar activeTool={activeTool} setActiveTool={setActiveTool} />
      </div>
      <CornerstoneViewer files={files} activeTool={activeTool} />
    </div>
  );
}

export default App;
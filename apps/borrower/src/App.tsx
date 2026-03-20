import { BrowserRouter } from "react-router-dom";
import { BorrowerApp } from "./BorrowerApp";
import { defaultBorrowerConfig } from "./standaloneConfig";

/** Standalone entry: own router + mock config. When in shell, shell injects config at mount. */
export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL || ""}>
      <div className="min-h-screen bg-gray-50 p-6">
        <BorrowerApp config={defaultBorrowerConfig} />
      </div>
    </BrowserRouter>
  );
}

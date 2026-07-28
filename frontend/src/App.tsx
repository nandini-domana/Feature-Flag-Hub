import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import Environments from "./pages/Environments";
import FeatureFlags from "./pages/FeatureFlags";
import TargetingRules from "./pages/TargetingRules";
import EnvironmentOverrides from "./pages/EnvironmentOverrides";
import FlagDetails from "./pages/FlagDetails";
import AuditLogs from "./pages/AuditLogs";
import SystemStatus from "./pages/SystemStatus";
import EvaluateFlag from "./pages/EvaluateFlag";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="environments" element={<Environments />} />
        <Route path="feature-flags" element={<FeatureFlags />} />
        <Route path="flags/:id" element={<FlagDetails />} />
        <Route path="targeting-rules" element={<TargetingRules />} />
        <Route
          path="environment-overrides/:flagId"
          element={<EnvironmentOverrides />}
        />
        <Route
          path="evaluate/:flagId"
          element={<EvaluateFlag />}
        />
        <Route path="audit-logs" element={<AuditLogs />} />
        <Route path="system-status" element={<SystemStatus />} />
      </Route>
    </Routes>
  );
}

export default App;
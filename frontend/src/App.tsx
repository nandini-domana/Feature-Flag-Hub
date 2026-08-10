import { Routes, Route} from "react-router-dom";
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
import Login from "./pages/Login";
import Signup from "./pages/signup";
import ForgotPassword from "./pages/ForgotPassword";
import LoadingScreen from "./pages/LoadingScreen";
import Settings from "./pages/Settings";
import CleanupSuggestions from "./pages/CleanupSuggestions";
import { EnvironmentProvider } from "./pages/EnvironmentContext";

function App() {
  return (
    <EnvironmentProvider>
      <Routes>

        {/* Authentication Pages */}

        <Route path="/" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Main Project */}

        <Route path="/loading" element={<LoadingScreen />} />

        <Route path="/" element={<MainLayout />}>

          <Route path="dashboard" element={<Dashboard />} />

          <Route path="environments" element={<Environments />} />

          <Route path="feature-flags" element={<FeatureFlags />} />

          <Route
            path="cleanup"
            element={<CleanupSuggestions />}
          />

          <Route path="flags/:id" element={<FlagDetails />} />

          <Route
            path="settings"
            element={<Settings />}
          />

          <Route
            path="targeting-rules"
            element={<TargetingRules />}
          />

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
    </EnvironmentProvider>
  );
}

export default App;
import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import EligibilityChecker from "../pages/EligibilityChecker";
import Schemes from "../pages/Schemes";
import Dashboard from "../pages/Dashboard";
import SchemeDetails from "../pages/SchemeDetails";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/check-eligibility" element={<EligibilityChecker />} />
      <Route path="/schemes" element={<Schemes />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/schemes/:id" element={<SchemeDetails />} />
    </Routes>
  );
}
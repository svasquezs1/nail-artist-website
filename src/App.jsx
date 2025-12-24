import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/public/Home";
import Login from "./pages/Login";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import NotFound from "./pages/NotFound";
import Loader from "./components/ui/Loader";

// ✅ Lazy admin pages
const Dashboard = lazy(() => import("./pages/admin/Dashboard"));
const ManagePortfolio = lazy(() => import("./pages/admin/ManagePortfolio"));
const ManageServices = lazy(() => import("./pages/admin/ManageServices"));
const ManageFAQs = lazy(() => import("./pages/admin/ManageFAQs"));
const ManageMessages = lazy(() => import("./pages/admin/ManageMessages"));
const Settings = lazy(() => import("./pages/admin/Settings"));

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />

      {/* ✅ Admin routes lazy */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <Suspense fallback={<Loader label="Cargando panel…" />}>
              <Dashboard />
            </Suspense>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/portfolio"
        element={
          <ProtectedRoute>
            <Suspense fallback={<Loader label="Cargando portfolio…" />}>
              <ManagePortfolio />
            </Suspense>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/services"
        element={
          <ProtectedRoute>
            <Suspense fallback={<Loader label="Cargando servicios…" />}>
              <ManageServices />
            </Suspense>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/faqs"
        element={
          <ProtectedRoute>
            <Suspense fallback={<Loader label="Cargando FAQs…" />}>
              <ManageFAQs />
            </Suspense>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/messages"
        element={
          <ProtectedRoute>
            <Suspense fallback={<Loader label="Cargando mensajes…" />}>
              <ManageMessages />
            </Suspense>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/settings"
        element={
          <ProtectedRoute>
            <Suspense fallback={<Loader label="Cargando configuración…" />}>
              <Settings />
            </Suspense>
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

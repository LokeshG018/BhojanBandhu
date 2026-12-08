import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense } from "react";

import RouteLoader from "../components/common/RouteLoader";
import NotFound from "../pages/common/NotFound";

/* Route Modules */
import PublicRoutes from "./PublicRoutes";
import AuthRoutes from "./AuthRoutes";
import CustomerRoutes from "./CustomerRoutes";
import VendorRoutes from "./VendorRoutes";
import AdminRoutes from "./AdminRoutes";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteLoader />}>
        <Routes>

          {/* Public Website */}
          {PublicRoutes}

          {/* Authentication */}
          {AuthRoutes}

          {/* Customer Portal */}
          {CustomerRoutes}

          {/* Vendor Portal */}
          {VendorRoutes}

          {/* Admin Portal */}
          {AdminRoutes()}

          {/* 404 */}
          <Route path="*" element={<NotFound />} />

        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
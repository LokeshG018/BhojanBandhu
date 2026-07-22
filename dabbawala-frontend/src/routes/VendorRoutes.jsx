import { lazy } from "react";
import { Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";
import VendorLayout from "../layouts/VendorLayout";

/* ===========================
   Vendor Pages
=========================== */

const VendorDashboard = lazy(() =>
  import("../pages/vendor/VendorDashboard")
);

const TodaysOrders = lazy(() =>
  import("../pages/vendor/TodaysOrders")
);

const MealManagement = lazy(() =>
  import("../pages/vendor/MealManagement")
);

const Customers = lazy(() =>
  import("../pages/vendor/Customers")
);

const DeliveryHistory = lazy(() =>
  import("../pages/vendor/DeliveryHistory")
);

const Earnings = lazy(() =>
  import("../pages/vendor/Earnings")
);

const Profile = lazy(() =>
  import("../pages/vendor/Profile")
);

const VendorRoutes = (
  <Route
    element={
      <ProtectedRoute allowedRoles={["VENDOR"]} />
    }
  >
    <Route
      path="/vendor"
      element={<VendorLayout />}
    >
      {/* Redirect /vendor → /vendor/dashboard */}
      <Route
        index
        element={<Navigate to="dashboard" replace />}
      />

      {/* Dashboard */}
      <Route
        path="dashboard"
        element={<VendorDashboard />}
      />

      {/* Today's Orders */}
      <Route
        path="today-orders"
        element={<TodaysOrders />}
      />

      {/* Meal Management */}
      <Route
        path="meal-management"
        element={<MealManagement />}
      />

      {/* Customers */}
      <Route
        path="customers"
        element={<Customers />}
      />

      {/* Delivery History */}
      <Route
        path="delivery-history"
        element={<DeliveryHistory />}
      />

      {/* Earnings */}
      <Route
        path="earnings"
        element={<Earnings />}
      />

      {/* Profile */}
      <Route
        path="profile"
        element={<Profile />}
      />
    </Route>
  </Route>
);

export default VendorRoutes;
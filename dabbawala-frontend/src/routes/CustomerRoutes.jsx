import { lazy } from "react";
import { Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";
import CustomerLayout from "../layouts/CustomerLayout";

/* ===========================
   Customer Pages
=========================== */

const CustomerDashboard = lazy(() =>
  import("../pages/customer/CustomerDashboard")
);

const CustomerProviderView = lazy(() =>
  import("../pages/customer/CustomerProviderView")
);

const Orders = lazy(() =>
  import("../pages/customer/Orders")
);

const Subscription = lazy(() =>
  import("../pages/customer/Subscription")
);

const DeliveryTracking = lazy(() =>
  import("../pages/customer/DeliveryTracking")
);

const Notifications = lazy(() =>
  import("../pages/customer/Notifications")
);

const Profile = lazy(() =>
  import("../pages/customer/Profile")
);

const Settings = lazy(() =>
  import("../pages/customer/Settings")
);

const CustomerRoutes = (
  <Route
    element={
      <ProtectedRoute
        allowedRoles={["CUSTOMER"]}
      />
    }
  >
    <Route
      path="/customer"
      element={<CustomerLayout />}
    >
      {/* Redirect /customer → /customer/dashboard */}
      <Route
        index
        element={<Navigate to="dashboard" replace />}
      />

      {/* Dashboard */}
      <Route
        path="dashboard"
        element={<CustomerDashboard />}
      />

      {/* Provider Details */}
      <Route
        path="provider/:providerId"
        element={<CustomerProviderView />}
      />

      {/* Orders */}
      <Route
        path="orders"
        element={<Orders />}
      />

      {/* Subscription */}
      <Route
        path="subscription"
        element={<Subscription />}
      />

      {/* Delivery Tracking */}
      <Route
        path="delivery-tracking"
        element={<DeliveryTracking />}
      />

      {/* Notifications */}
      <Route
        path="notifications"
        element={<Notifications />}
      />

      {/* Profile */}
      <Route
        path="profile"
        element={<Profile />}
      />

      {/* Settings */}
      <Route
        path="settings"
        element={<Settings />}
      />
    </Route>
  </Route>
);

export default CustomerRoutes;
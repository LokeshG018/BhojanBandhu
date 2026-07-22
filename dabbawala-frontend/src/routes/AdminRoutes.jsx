import { lazy } from "react";
import { Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";
import AdminLayout from "../layouts/AdminLayout";

/* ===========================
   Lazy Loaded Admin Pages
=========================== */

const AdminDashboard = lazy(() =>
  import("../components/admin/AdminDashboard")
);

const Categories = lazy(() =>
  import("../components/admin/Categories")
);

const ManageCustomers = lazy(() =>
  import("../components/admin/ManageCustomers")
);

const ManageMeals = lazy(() =>
  import("../components/admin/ManageMeals")
);

const ManageOrders = lazy(() =>
  import("../components/admin/ManageOrders")
);

const ManageUsers = lazy(() =>
  import("../components/admin/ManageUsers")
);

const ManageVendors = lazy(() =>
  import("../components/admin/ManageVendors")
);

const Reports = lazy(() =>
  import("../components/admin/Reports")
);

const Settings = lazy(() =>
  import("../components/admin/Settings")
);

export default function AdminRoutes() {
  return (
    <Route
      element={
        <ProtectedRoute
          allowedRoles={["ADMIN"]}
        />
      }
    >
      <Route
        path="/admin"
        element={<AdminLayout />}
      >
        {/* Redirect /admin → /admin/dashboard */}
        <Route
          index
          element={<Navigate to="dashboard" replace />}
        />

        {/* Dashboard */}
        <Route
          path="dashboard"
          element={<AdminDashboard />}
        />

        {/* User Management */}
        <Route
          path="users"
          element={<ManageUsers />}
        />

        {/* Vendor Management */}
        <Route
          path="vendors"
          element={<ManageVendors />}
        />

        {/* Customer Management */}
        <Route
          path="customers"
          element={<ManageCustomers />}
        />

        {/* Meal Management */}
        <Route
          path="meals"
          element={<ManageMeals />}
        />

        {/* Order Management */}
        <Route
          path="orders"
          element={<ManageOrders />}
        />

        {/* Categories */}
        <Route
          path="categories"
          element={<Categories />}
        />

        {/* Reports */}
        <Route
          path="reports"
          element={<Reports />}
        />

        {/* Settings */}
        <Route
          path="settings"
          element={<Settings />}
        />
      </Route>
    </Route>
  );
}
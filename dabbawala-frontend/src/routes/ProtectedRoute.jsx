// import { useContext } from "react";
import {
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";

import { AuthContext } from "../context/AuthContext";

function ProtectedRoute({ allowedRoles = [] }) {
  const { user, isAuthenticated } = useContext(AuthContext);
  const location = useLocation();

  // User is not logged in
  if (!isAuthenticated || !user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  // Convert backend role to frontend role
  const roleMap = {
    CUSTOMER: "CUSTOMER",
    PROVIDER: "VENDOR",
    VENDOR: "VENDOR",
    ADMIN: "ADMIN",
  };

  const userRole =
    roleMap[user.role] ||
    user.role?.toUpperCase() ||
    "";

  // Check role if required
  if (
    allowedRoles.length > 0 &&
    !allowedRoles.some(
      role => role.toUpperCase() === userRole
    )
  ) {
    return (
      <Navigate
        to="/unauthorized"
        replace
      />
    );
  }

  return <Outlet />;
}

export default ProtectedRoute;
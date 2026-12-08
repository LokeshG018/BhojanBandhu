import { useContext } from "react";
import {
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";

import { AuthContext } from "../context/contexts";

const ROLE_MAP = {
  ROLE_CUSTOMER: "CUSTOMER",
  CUSTOMER: "CUSTOMER",
  ROLE_VENDOR: "VENDOR",
  VENDOR: "VENDOR",
  PROVIDER: "VENDOR",
  ROLE_ADMIN: "ADMIN",
  ADMIN: "ADMIN",
};

function ProtectedRoute({ allowedRoles = [] }) {
  const { user, isAuthenticated } = useContext(AuthContext);
  const location = useLocation();

  if (!isAuthenticated || !user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  const rawRole = user.role?.toUpperCase() || "";
  const userRole = ROLE_MAP[rawRole] || rawRole.replace(/^ROLE_/, "");

  if (
    allowedRoles.length > 0 &&
    !allowedRoles.some((role) => role.toUpperCase() === userRole)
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
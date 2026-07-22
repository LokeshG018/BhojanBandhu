// import { lazy, Suspense } from "react";
// import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

// import MainLayout from "../layouts/MainLayout";
// import CustomerLayout from "../layouts/CustomerLayout";
// import VendorLayout from "../layouts/VendorLayout";
// import AdminLayout from "../layouts/AdminLayout";
// import ProtectedRoute from "./ProtectedRoute";

// import Home from "../pages/common/Home";
// import About from "../pages/common/About";
// import Services from "../pages/common/Services";
// import Pricing from "../pages/common/Pricing";
// import Contact from "../pages/common/Contact";
// import FAQ from "../pages/common/FAQ";
// import NotFound from "../pages/common/NotFound";
// import PortalPlaceholder from "../pages/common/PortalPlaceholder";
// import EnterpriseErrorPage from "../components/enterprise/EnterpriseErrorPage";
// import { adminPages, authPages, publicPages, customerPages, vendorPages } from "../config/enterpriseConfig";

// import Login from "../pages/auth/Login";
// import Register from "../pages/auth/Register";
// import ForgotPassword from "../pages/auth/ForgotPassword";

// const CustomerDashboard = lazy(() => import("../pages/customer/CustomerDashboard"));
// const CustomerProviderView = lazy(() => import("../pages/customer/CustomerProviderView"));
// const VendorDashboard = lazy(() => import("../pages/vendor/VendorDashboard"));
// const AdminDashboard = lazy(() => import("../components/admin/AdminDashboard"));

// function RouteLoader() {
//   return (
//     <div className="grid min-h-screen place-items-center bg-orange-50">
//       <div className="rounded-3xl bg-white p-6 text-center shadow-xl shadow-orange-950/10">
//         <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />
//         <p className="mt-4 font-bold text-stone-700">Loading workspace</p>
//       </div>
//     </div>
//   );
// }

// function AppRoutes() {
//   return (
//     <BrowserRouter>
//       <Suspense fallback={<RouteLoader />}>
//         <Routes>
//           <Route element={<MainLayout />}>
//             <Route path="/" element={<Home />} />
//             <Route path="/home" element={<Home />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/services" element={<Services />} />
//             <Route path="/pricing" element={<Pricing />} />
//             <Route path="/contact" element={<Contact />} />
//             <Route path="/faq" element={<FAQ />} />
//             {publicPages.map((page) => (
//               <Route key={page.key} path={`/${page.key}`} element={<PortalPlaceholder page={page} variant="public" />} />
//             ))}
//           </Route>

//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//           <Route path="/forgot-password" element={<ForgotPassword />} />
//           {authPages.map((page) => (
//             <Route key={page.key} path={`/${page.key}`} element={<PortalPlaceholder page={page} variant="public" />} />
//           ))}
//           <Route path="/500" element={<EnterpriseErrorPage code="500" title="Service temporarily unavailable" description="The Smart Dabbawala platform hit an unexpected error. The recovery path keeps users oriented and gives support a clear entry point." />} />

//           <Route element={<ProtectedRoute allowedRoles={["customer"]} />}>
//             <Route path="/customer" element={<CustomerLayout />}>
//               <Route index element={<Navigate to="/customer/dashboard" replace />} />
//               <Route path="dashboard" element={<CustomerDashboard />} />
//               <Route path="provider/:providerId" element={<CustomerProviderView />} />
//               {customerPages.map((page) => (
//                 <Route key={page.key} path={page.key} element={<PortalPlaceholder page={page} />} />
//               ))}
//             </Route>
//           </Route>

//           <Route element={<ProtectedRoute allowedRoles={["vendor"]} />}>
//             <Route path="/vendor" element={<VendorLayout />}>
//               <Route index element={<Navigate to="/vendor/dashboard" replace />} />
//               <Route path="dashboard" element={<VendorDashboard />} />
//               {vendorPages.map((page) => (
//                 <Route key={page.key} path={page.key} element={<PortalPlaceholder page={page} />} />
//               ))}
//             </Route>
//           </Route>

//           <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
//             <Route path="/admin" element={<AdminLayout />}>
//               <Route index element={<Navigate to="/admin/dashboard" replace />} />
//               <Route path="dashboard" element={<AdminDashboard />} />
//               {adminPages.map((page) => (
//                 <Route key={page.key} path={page.key} element={<PortalPlaceholder page={page} />} />
//               ))}
//             </Route>
//           </Route>

//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </Suspense>
//     </BrowserRouter>
//   );
// }

// export default AppRoutes;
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
          {PublicRoutes()}

          {/* Authentication */}
          {AuthRoutes()}

          {/* Customer Portal */}
          {CustomerRoutes()}

          {/* Vendor Portal */}
          {VendorRoutes()}

          {/* Admin Portal */}
          {AdminRoutes()}

          {/* 404 */}
          <Route path="*" element={<NotFound />} />

        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
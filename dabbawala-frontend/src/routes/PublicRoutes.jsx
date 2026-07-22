import { Route, Navigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/common/Home";
import About from "../pages/common/About";
import Services from "../pages/common/Services";
import Pricing from "../pages/common/Pricing";
import Contact from "../pages/common/Contact";
import FAQ from "../pages/common/FAQ";

import EnterpriseErrorPage from "../components/enterprise/EnterpriseErrorPage";

const PublicRoutes = (
  <>
    <Route element={<MainLayout />}>

      {/* Redirect "/" → "/home" */}
      <Route
        index
        element={<Navigate to="/home" replace />}
      />

      <Route
        path="/home"
        element={<Home />}
      />

      <Route
        path="/about"
        element={<About />}
      />

      <Route
        path="/services"
        element={<Services />}
      />

      <Route
        path="/pricing"
        element={<Pricing />}
      />

      <Route
        path="/contact"
        element={<Contact />}
      />

      <Route
        path="/faq"
        element={<FAQ />}
      />

    </Route>

    {/* Error Pages */}

    <Route
      path="/unauthorized"
      element={
        <EnterpriseErrorPage
          code="403"
          title="Access Denied"
          description="You don't have permission to access this page."
        />
      }
    />

    <Route
      path="/500"
      element={
        <EnterpriseErrorPage
          code="500"
          title="Internal Server Error"
          description="Something went wrong. Please try again later."
        />
      }
    />
  </>
);

export default PublicRoutes;
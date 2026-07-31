import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";

import PublicLayout  from "./components/common/PublicLayout";
import HomePage      from "./pages/public/HomePage";
import AboutPage     from "./pages/public/AboutPage";
import SolutionsPage from "./pages/public/SolutionsPage";
import CareersPage   from "./pages/public/CareersPage";
import ContactPage   from "./pages/public/ContactPage";

/**
 * Atithya — fully static marketing site.
 * No backend, no authentication, no API calls.
 * All form submissions are handled client-side via EmailJS (see src/lib/emailjsService.js).
 */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/"          element={<HomePage />} />
          <Route path="/about"     element={<AboutPage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/careers"   element={<CareersPage />} />
          <Route path="/contact"   element={<ContactPage />} />
        </Route>

        {/* Catch-all → home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Analytics />
    </BrowserRouter>
  );
}

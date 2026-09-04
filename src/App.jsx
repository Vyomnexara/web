import { useEffect, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Layout from "./components/layout/Layout";
import VerticalChooser from "./components/VerticalChooser";
import { VerticalProvider } from "./context/VerticalContext";
import Home from "./pages/Home";
import AboutPage from "./pages/About";
import Services from "./pages/Services";
import CareersPage from "./pages/Careers";
import IndustriesPage from "./pages/Industries";
import ContactPage from "./pages/Contact";
import ITHome from "./pages/it/ITHome";
import ITAboutPage from "./pages/it/ITAboutPage";
import ITServicesPage from "./pages/it/ITServicesPage";
import ITTechnologyPage from "./pages/it/ITTechnologyPage";
import ITIndustriesPage from "./pages/it/ITIndustriesPage";
import CancelConsultation from "./pages/CancelConsultation";
import Blog from "./pages/Blog";
/* Markdown renderer is ~200 kB and only a post page needs it, so it is split
   out of the main bundle rather than loading on every route. */
const BlogPost = lazy(() => import("./pages/BlogPost"));

/* Scrolls to the hash target on navigation (e.g. /services#secretarial, /it/services#database-cloud),
   or to the top when there is no hash. */
const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <VerticalProvider>
        <ScrollManager />
        <VerticalChooser />
        <Layout>
          <Routes>
            {/* Corporate Advisory — Vyomnexara Consulting LLP */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<Services />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<Suspense fallback={null}><BlogPost /></Suspense>} />

            {/* Information Technology — Vyomnexara Information Technology */}
            <Route path="/it" element={<ITHome />} />
            <Route path="/it/about" element={<ITAboutPage />} />
            <Route path="/it/services" element={<ITServicesPage />} />
            <Route path="/it/technology" element={<ITTechnologyPage />} />
            <Route path="/it/industries" element={<ITIndustriesPage />} />
            {/* Contact is shared: the enquiry form picks the practice, so the
                old per-vertical URL redirects rather than 404ing. */}
            <Route path="/it/contact" element={<Navigate to="/contact" replace />} />
            <Route path="/it/blog" element={<Blog />} />
            <Route path="/it/blog/:slug" element={<Suspense fallback={null}><BlogPost /></Suspense>} />

            {/* Linked from the confirmation email */}
            <Route path="/consultation/cancel" element={<CancelConsultation />} />
          </Routes>
        </Layout>
      </VerticalProvider>
    </BrowserRouter>
  );
}

export default App;

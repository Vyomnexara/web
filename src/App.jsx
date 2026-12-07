import { useEffect, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation, useParams } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import AboutPage from "./pages/About";
import ServicesPage from "./pages/Services";
import TechnologyPage from "./pages/Technology";
import IndustriesPage from "./pages/Industries";
import ContactPage from "./pages/Contact";
import CancelConsultation from "./pages/CancelConsultation";
import Blog from "./pages/Blog";
/* Markdown renderer is ~200 kB and only a post page needs it, so it is split
   out of the main bundle rather than loading on every route. */
const BlogPost = lazy(() => import("./pages/BlogPost"));

/* Scrolls to the hash target on navigation (e.g. /services#database-cloud),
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

/* The site used to live under /it; old links and bookmarks land on the same
   page at its new root path, keeping any #section hash. */
const LegacyRedirect = ({ to }) => {
  const { hash } = useLocation();
  return <Navigate to={`${to}${hash}`} replace />;
};

const LegacyPostRedirect = () => {
  const { slug } = useParams();
  return <Navigate to={`/blog/${slug}`} replace />;
};

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollManager />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/technology" element={<TechnologyPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Suspense fallback={null}><BlogPost /></Suspense>} />

          {/* Linked from the confirmation email */}
          <Route path="/consultation/cancel" element={<CancelConsultation />} />

          {/* Retired URLs */}
          <Route path="/it" element={<LegacyRedirect to="/" />} />
          <Route path="/it/about" element={<LegacyRedirect to="/about" />} />
          <Route path="/it/services" element={<LegacyRedirect to="/services" />} />
          <Route path="/it/technology" element={<LegacyRedirect to="/technology" />} />
          <Route path="/it/industries" element={<LegacyRedirect to="/industries" />} />
          <Route path="/it/contact" element={<LegacyRedirect to="/contact" />} />
          <Route path="/it/blog" element={<LegacyRedirect to="/blog" />} />
          <Route path="/it/blog/:slug" element={<LegacyPostRedirect />} />
          <Route path="/careers" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;

import React, { lazy, Suspense, useEffect } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { MotionConfig } from "motion/react";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import { pages } from "./data/pages";
import { books, levels, workshops, slugify } from "./data/content";
import "./styles.css";
import "./styles/actions.css";
import "./styles/phase2.css";
const Passport = lazy(() => import("./pages/Passport"));
const Editorial = lazy(() => import("./pages/Editorial"));
const Catalogue = lazy(() => import("./pages/Catalogue"));
const BookDetail = lazy(() =>
  import("./pages/Catalogue").then((m) => ({ default: m.BookDetail })),
);
const PathwayDetail = lazy(() =>
  import("./pages/Catalogue").then((m) => ({ default: m.PathwayDetail })),
);
const WorkshopDetail = lazy(() =>
  import("./pages/Catalogue").then((m) => ({ default: m.WorkshopDetail })),
);
const FutureMap = lazy(() => import("./pages/FutureMap"));
const Membership = lazy(() => import("./pages/Membership"));
const HerVoices = lazy(() => import("./pages/Community"));
const VoiceDetail = lazy(() =>
  import("./pages/Community").then((m) => ({ default: m.VoiceDetail })),
);
const Events = lazy(() => import("./pages/Events"));
const EventDetail = lazy(() =>
  import("./pages/Events").then((m) => ({ default: m.EventDetail })),
);
const SearchPage = lazy(() =>
  import("./pages/Utility").then((m) => ({ default: m.SearchPage })),
);
const Contact = lazy(() =>
  import("./pages/Utility").then((m) => ({ default: m.Contact })),
);
const FAQPage = lazy(() =>
  import("./pages/Utility").then((m) => ({ default: m.FAQPage })),
);
const SignIn = lazy(() =>
  import("./pages/Utility").then((m) => ({ default: m.SignIn })),
);
const Shop = lazy(() =>
  import("./pages/Utility").then((m) => ({ default: m.Shop })),
);
const Legal = lazy(() =>
  import("./pages/Utility").then((m) => ({ default: m.Legal })),
);
const NotFound = lazy(() => import("./pages/NotFound"));
function Metadata() {
  const { pathname: rawPathname } = useLocation();
  const pathname = rawPathname.replace(/\/+$/, "") || "/";
  useEffect(() => {
    const slug = pathname.split("/").pop();
    const item =
      books.find((x) => slugify(x.t) === slug) ||
      levels.find((x) => slugify(x.t) === slug);
    const workshop = workshops.find((w) => w.id === slug);
    const title =
      pathname === "/"
        ? "The future belongs to her."
        : pages[pathname]?.title ||
          item?.t ||
          workshop?.title ||
          (slug
            ? slug.replaceAll("-", " ").replace(/\b\w/g, (c) => c.toUpperCase())
            : "SHE.AI");
    document.title = `${title} | SHE.AI Global Women’s AI Academy`;
    const description =
      pages[pathname]?.description ||
      (item && "s" in item ? item.s : workshop?.description) ||
      `Explore ${title.toLowerCase()} at SHE.AI, an African-born academy for women shaping the age of intelligence.`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", document.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", description);
  }, [pathname]);
  return null;
}
function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter
        basename={import.meta.env.BASE_URL.replace(/\/$/, "") || "/"}
      >
        <Metadata />
        <Suspense
          fallback={
            <div className="wrap section" role="status">
              Loading the Academy…
            </div>
          }
        >
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="/passport" element={<Passport />} />
              {Object.keys(pages)
                .filter((path) => path !== "/passport")
                .map((path) => (
                  <Route path={path} element={<Editorial />} key={path} />
                ))}
              <Route
                path="/learn/pathways"
                element={<Catalogue kind="pathways" />}
              />
              <Route path="/learn/pathways/:slug" element={<PathwayDetail />} />
              <Route path="/learn/books" element={<Catalogue kind="books" />} />
              <Route path="/learn/books/:slug" element={<BookDetail />} />
              <Route
                path="/learn/workshops"
                element={<Catalogue kind="workshops" />}
              />
              <Route
                path="/learn/workshops/:slug"
                element={<WorkshopDetail />}
              />
              <Route path="/learn/future-map" element={<FutureMap />} />
              <Route path="/membership" element={<Membership />} />
              <Route
                path="/membership/founding"
                element={<Membership founding />}
              />
              <Route path="/join" element={<Membership join />} />
              <Route path="/community/her-voices" element={<HerVoices />} />
              <Route
                path="/community/her-voices/:slug"
                element={<VoiceDetail />}
              />
              <Route path="/events" element={<Events />} />
              <Route
                path="/events/high-tea"
                element={<EventDetail type="tea" />}
              />
              <Route
                path="/events/conference"
                element={<EventDetail type="conference" />}
              />
              <Route path="/events/:slug" element={<EventDetail />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/sign-in" element={<SignIn />} />
              <Route path="/shop" element={<Shop />} />
              {(["privacy", "terms", "accessibility"] as const).map((kind) => (
                <Route
                  key={kind}
                  path={`/${kind}`}
                  element={<Legal kind={kind} />}
                />
              ))}
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </MotionConfig>
  );
}
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

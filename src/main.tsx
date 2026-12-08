import React, { lazy, Suspense, useEffect } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { MotionConfig } from "motion/react";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import { pages } from "./data/pages";
import { pageMetadata } from "./data/metadata";
import "./styles.css";
import "./styles/actions.css";
import "./styles/phase2.css";
import "./styles/phase3.css";
import "./styles/phase31.css";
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
const Join = lazy(() => import("./pages/Join"));
const Launch = lazy(() => import("./pages/Launch"));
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
    const metadata = pageMetadata(pathname);
    const siteUrl = (
      import.meta.env.VITE_SITE_URL ||
      "https://frankd-ux.github.io/sheai-global-academy"
    ).replace(/\/$/, "");
    const canonical = siteUrl + (pathname === "/" ? "/" : pathname);
    document.title = `${metadata.title} | SHE.AI Global Women’s AI Academy`;
    const setMeta = (selector: string, attribute: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(
        `meta[${selector}="${attribute}"]`,
      );
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(selector, attribute);
        document.head.append(element);
      }
      element.content = value;
    };
    for (const [name, value] of Object.entries({
      robots:
        import.meta.env.VITE_INDEXING_MODE === "preview" ||
        ["/join", "/search", "/sign-in", "/page-not-found"].includes(pathname)
          ? "noindex, nofollow"
          : "index, follow",
      description: metadata.description,
      "twitter:card": "summary_large_image",
      "twitter:title": document.title,
      "twitter:description": metadata.description,
      "twitter:image": siteUrl + metadata.image,
      "twitter:image:alt": metadata.imageAlt,
    }))
      setMeta("name", name, value);
    for (const [name, value] of Object.entries({
      "og:title": document.title,
      "og:description": metadata.description,
      "og:type": "website",
      "og:url": canonical,
      "og:image": siteUrl + metadata.image,
      "og:image:alt": metadata.imageAlt,
      "og:image:width": "1200",
      "og:image:height": "630",
      "og:site_name": "SHE.AI Global Women’s AI Academy",
      "og:locale": "en_GB",
    }))
      setMeta("property", name, value);
    let link = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.append(link);
    }
    link.href = canonical;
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
            <div className="wrap section route-loading" role="status">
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
              <Route path="/join" element={<Join />} />
              <Route path="/launch" element={<Launch />} />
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

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { ArrowUp, ChevronDown, Menu, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  navigation,
  legacy,
  books,
  bookPath,
  levels,
  levelPath,
} from "../data/content";
import { InterestForm } from "./Forms";
import { WhatsAppLink } from "./ContactActions";

const KitsoGuide = lazy(() => import("./KitsoGuide"));
function KitsoMark() {
  return (
    <svg aria-hidden="true" className="kitso-mark" viewBox="-52 -52 104 104">
      <polygon points="0,-16 8.5,-32 0,-50 -8.5,-32" />
      <polygon points="9.4,-12.9 25.7,-20.9 29.4,-40.5 11.9,-30.9" />
      <polygon points="15.2,-4.9 33.1,-1.8 47.6,-15.5 27.8,-18" />
      <polygon points="15.2,4.9 27.8,18 47.6,15.5 33.1,1.8" />
      <polygon points="9.4,12.9 11.9,30.9 29.4,40.5 25.7,20.9" />
      <polygon points="0,16 -8.5,32 0,50 8.5,32" />
      <polygon points="-9.4,12.9 -25.7,20.9 -29.4,40.5 -11.9,30.9" />
      <polygon points="-15.2,4.9 -33.1,1.8 -47.6,15.5 -27.8,18" />
      <polygon points="-15.2,-4.9 -27.8,-18 -47.6,-15.5 -33.1,-1.8" />
      <polygon points="-9.4,-12.9 -11.9,-30.9 -29.4,-40.5 -25.7,-20.9" />
      <circle r="6.5" />
    </svg>
  );
}
export function Logo() {
  return (
    <Link className="brand" to="/">
      <span>
        SHE<span className="brand-dot">.</span>AI
      </span>
      <span className="brand-caption">
        GLOBAL WOMEN’S
        <br />
        AI ACADEMY
      </span>
      <span className="sr-only">Home</span>
    </Link>
  );
}
export default function Layout() {
  const [menu, setMenu] = useState<string | null>(null),
    [mobile, setMobile] = useState(false),
    [announcement, setAnnouncement] = useState(true),
    [newsletter, setNewsletter] = useState(false),
    [kitso, setKitso] = useState(false);
  const location = useLocation(),
    navigate = useNavigate();
  const header = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const newsletterButton = useRef<HTMLButtonElement>(null);
  const kitsoButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setMenu(null);
    setMobile(false);
    setKitso(false);
    const hash = location.hash.slice(1);
    if (location.pathname === "/" && hash) {
      if (legacy[hash]) {
        navigate(legacy[hash], { replace: true });
        return;
      }
      if (hash.startsWith("book-")) {
        const book = books[Number(hash.slice(5)) - 1];
        if (book) {
          navigate(bookPath(book), { replace: true });
          return;
        }
      }
      if (hash.startsWith("level-")) {
        const level = levels[Number(hash.slice(6)) - 1];
        if (level) {
          navigate(levelPath(level), { replace: true });
          return;
        }
      }
    }
    window.scrollTo(0, 0);
    if (hash) {
      setTimeout(() => document.getElementById(hash)?.scrollIntoView(), 150);
    }
  }, [location.pathname, location.hash, navigate]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (menu) document.getElementById(`nav-${menu}`)?.focus();
        if (mobile) document.getElementById("mobile-menu-toggle")?.focus();
        setMenu(null);
        setMobile(false);
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [menu, mobile]);
  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);
  useEffect(() => {
    if (newsletter) dialog.current?.showModal();
    else dialog.current?.close();
  }, [newsletter]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {announcement && (
        <div className="announcement">
          <Link to="/learn/books/the-future-belongs-to-her">
            Discover Book One · The Future Belongs to Her · In editorial{" "}
          </Link>
          <button
            aria-label="Dismiss announcement"
            onClick={() => setAnnouncement(false)}
          >
            <X size={14} />
          </button>
        </div>
      )}
      <header
        ref={header}
        className="site-header"
        onMouseLeave={() => setMenu(null)}
      >
        <div className="header-inner">
          <Logo />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <div className="nav-item" key={item.label}>
                <button
                  id={`nav-${item.label}`}
                  aria-expanded={menu === item.label}
                  aria-controls={`menu-${item.label}`}
                  onClick={(event) =>
                    setMenu(
                      event.detail === 0 && menu === item.label
                        ? null
                        : item.label,
                    )
                  }
                  onMouseEnter={() => setMenu(item.label)}
                >
                  {item.label}
                  <ChevronDown size={10} />
                </button>
              </div>
            ))}
          </nav>
          <div className="header-actions">
            <Link
              to="/search"
              className="icon-button"
              aria-label="Search the Academy"
            >
              <Search size={18} />
            </Link>
            <Link className="button header-join" to="/join">
              Join SHE.AI
            </Link>
            <button
              aria-label={mobile ? "Close navigation" : "Open navigation"}
              aria-expanded={mobile}
              aria-controls="mobile-navigation"
              id="mobile-menu-toggle"
              className="mobile-toggle icon-button"
              onClick={() => setMobile(!mobile)}
            >
              {mobile ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menu && (
            <motion.div
              key={menu}
              className="mega-menu"
              id={`menu-${menu}`}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div>
                <p className="eyebrow">EXPLORE SHE.AI</p>
                <h2>
                  {menu === "Learn"
                    ? "Intelligence begins with you."
                    : menu === "Community"
                      ? "A place to belong."
                      : menu === "Institutions"
                        ? "A shared ambition."
                        : menu === "Membership"
                          ? "Your next chapter."
                          : menu === "Events"
                            ? "Come to the table."
                            : "Rooted here. Reaching further."}
                </h2>
                <Link to={navigation.find((x) => x.label === menu)!.path}>
                  Explore {menu.toLowerCase()}
                </Link>
              </div>
              <div className="mega-links">
                {navigation
                  .find((x) => x.label === menu)!
                  .links.map(([label, to]) => (
                    <Link key={to} to={to}>
                      {label}
                    </Link>
                  ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      {mobile && (
        <nav
          style={{ top: header.current?.getBoundingClientRect().bottom || 104 }}
          className="mobile-nav"
          id="mobile-navigation"
          aria-label="Mobile navigation"
        >
          {navigation.map((item) => (
            <details key={item.label}>
              <summary>
                {item.label}
                <ChevronDown size={18} />
              </summary>
              <Link to={item.path}>Explore {item.label}</Link>
              {item.links.map(([label, to]) => (
                <Link key={to} to={to}>
                  {label}
                </Link>
              ))}
            </details>
          ))}
          <Link className="button" to="/join">
            Join SHE.AI
          </Link>
        </nav>
      )}
      <main inert={mobile} id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer inert={mobile}>
        <div className="wrap">
          <div className="footer-top">
            <div>
              <Logo />
              <p>
                African intelligence.
                <br />
                Global elegance.
                <br />A future we shape together.
              </p>
              <p className="footer-house">
                Housed within the Global Women’s
                <br />
                Leadership Intelligence Institute.
              </p>
            </div>
            <div className="footer-links">
              {navigation
                .filter((x) =>
                  ["Learn", "Community", "Institutions"].includes(x.label),
                )
                .map((item) => (
                  <div key={item.label}>
                    <h3>{item.label}</h3>
                    {item.links.slice(0, 4).map(([label, to]) => (
                      <Link key={to} to={to}>
                        {label}
                      </Link>
                    ))}
                  </div>
                ))}
            </div>
          </div>
          <nav
            className="footer-participation"
            aria-label="Participation and institution"
          >
            <Link to="/about/founder">Our founder</Link>
            <Link to="/about/institute">The Institute</Link>
            <Link to="/membership">Membership options</Link>
            <Link to="/membership/founding">Founding membership</Link>
            <Link to="/launch">What is launching</Link>
            <Link to="/sign-in">Future member access</Link>
          </nav>
          <div className="footer-middle">
            <div>
              <p className="eyebrow">STAY PART OF THE CONVERSATION</p>
              <button
                ref={newsletterButton}
                className="newsletter-link"
                onClick={() => setNewsletter(true)}
              >
                A little intelligence in your inbox
              </button>
            </div>
            <div>
              <Link to="/contact">Talk to SHE.AI </Link>
              <WhatsAppLink className="footer-whatsapp">
                Chat with us on WhatsApp
              </WhatsAppLink>
              <Link to="/shop">The SHE.AI Shop </Link>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} SHE.AI Global Women’s AI Academy
            </span>
            <div>
              <Link to="/privacy">Privacy</Link>
              <Link to="/terms">Terms</Link>
              <Link to="/accessibility">Accessibility</Link>
              <button
                aria-label="Back to top"
                className="icon-button"
                onClick={() =>
                  window.scrollTo({
                    top: 0,
                    behavior: matchMedia("(prefers-reduced-motion: reduce)")
                      .matches
                      ? "instant"
                      : "smooth",
                  })
                }
              >
                <ArrowUp size={17} />
              </button>
            </div>
          </div>
        </div>
      </footer>
      <dialog
        ref={dialog}
        aria-labelledby="newsletter-title"
        onCancel={() => setNewsletter(false)}
        onClose={() => {
          setNewsletter(false);
          newsletterButton.current?.focus();
        }}
      >
        <button
          className="dialog-close icon-button"
          aria-label="Close newsletter"
          onClick={() => setNewsletter(false)}
        >
          <X />
        </button>
        <p className="eyebrow">LET’S STAY CONNECTED</p>
        <h2 id="newsletter-title">
          The next chapter,
          <br />
          in your inbox.
        </h2>
        {newsletter && <InterestForm kind="Newsletter" compact />}
      </dialog>
      <button
        ref={kitsoButton}
        className="kitso-fab"
        aria-label="Ask Kitso"
        aria-haspopup="dialog"
        aria-expanded={kitso}
        onClick={() => setKitso(true)}
      >
        <KitsoMark />
        <span>
          <small>AI guide</small>
          Ask Kitso
        </span>
      </button>
      {kitso && (
        <Suspense fallback={null}>
          <KitsoGuide
            onClose={() => {
              setKitso(false);
              window.setTimeout(() => kitsoButton.current?.focus());
            }}
          />
        </Suspense>
      )}
    </>
  );
}
